"""Optional: the narrator (Supertonic 3 through sherpa-onnx). Only needed to record new lines.

fetch() downloads the model files from npm as plain data (nothing from the packages is executed).
Model licence: OpenRAIL-M.
"""
import base64
import json
import os
import re
import subprocess
import tarfile

D = "voice/"
PKGS = ["@3sln/donki-lle-voice-multi@0.1.1", "@3sln/donki-lle-voice-multi-2@0.1.1", "@3sln/donki-lle-voice-multi-3@0.1.1"]


def fetch():
    if os.path.exists(D + "model/voice.bin"):
        return
    os.makedirs(D + "model", exist_ok=True)
    for p in PKGS:
        tgz = subprocess.run(["npm", "pack", "--ignore-scripts", "--silent", p], cwd=D, check=True, capture_output=True, text=True).stdout.split()[-1]
        with tarfile.open(D + tgz) as t:
            t.extractall(D + tgz[:-4], filter="data")
    v = open(D + "3sln-donki-lle-voice-multi-0.1.1/package/voice.js").read()
    j = json.loads(v[v.index("export default") + 14 :].strip().rstrip(";"))
    for name, f in j["files"].items():
        out = b""
        for part in f["parts"]:
            m = re.match(r"@3sln/(.+)@([\d.]+)/(c/.+)", part)
            s = open(f"{D}3sln-{m[1]}-{m[2]}/package/{m[3]}").read()
            out += base64.b64decode(re.search(r'"([^"]*)"', s)[1])
        assert len(out) == f["size"], name
        open(D + "model/" + os.path.basename(name), "wb").write(out)


def make():
    import sherpa_onnx as so

    fetch()
    m = D + "model/"
    s = so.OfflineTtsSupertonicModelConfig(m + "duration_predictor.onnx", m + "text_encoder.onnx", m + "vector_estimator.onnx", m + "vocoder.onnx", m + "tts.json", m + "unicode_indexer.bin", m + "voice.bin")
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=s, num_threads=4)))


def say(t, text, sid, speed, steps):
    import sherpa_onnx as so

    g = so.GenerationConfig()
    g.sid, g.speed, g.num_steps, g.extra = sid, speed, steps, {"lang": "en"}
    a = t.generate(text, g)
    return a.samples, a.sample_rate
