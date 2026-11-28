"""Regenerate NYTC af_heart narration locally. Model weights are downloaded separately."""
import argparse,json
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
p=argparse.ArgumentParser();p.add_argument('--model',required=True);p.add_argument('--voices',required=True);p.add_argument('--scripts',default='dist/audio/transcripts.json');p.add_argument('--out',default='narration-wav');args=p.parse_args()
model=Kokoro(args.model,args.voices);folder=Path(args.out);folder.mkdir(parents=True,exist_ok=True)
for i,text in enumerate(json.loads(Path(args.scripts).read_text()),1):
 samples,sr=model.create(text,voice='af_heart',speed=1.06,lang='en-us');peak=float(np.max(np.abs(samples)))
 if peak>.94:samples*=.94/peak
 sf.write(folder/f'chapter-{i}-nytc.wav',samples,sr,subtype='PCM_16');print(i,len(samples)/sr)
