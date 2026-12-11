#!/usr/bin/env python3
"""Recompute the invitation's POS and verse coverage from the pinned corpus.
Run: python scripts/build_companion_stats.py /path/to/quranic-corpus-morphology-0.4.txt
"""
import collections,csv,hashlib,json,re,sys
from pathlib import Path
src=Path(sys.argv[1]).read_bytes()
expected=json.loads(Path("data/generated/cumulative-vocabulary.json").read_text())["metadata"]["source"]["download_sha256"]
assert hashlib.sha256(src).hexdigest()==expected
pos=collections.defaultdict(set); counts=collections.Counter(); verses=set(); forms=set()
for row in csv.reader(src.decode().splitlines(),delimiter="\t",quoting=csv.QUOTE_NONE):
    if len(row)<4:continue
    m=re.match(r"^\((\d+):(\d+):",row[0])
    if not m or int(m.group(1))<78:continue
    verses.add((int(m.group(1)),int(m.group(2))))
    counts[row[2]]+=1
    tags=row[3].split("|")
    lemma=next((x[4:] for x in tags if x.startswith("LEM:")),None)
    if row[3].startswith("STEM|") and lemma:pos[row[2]].add(lemma)
    if row[2]=="V" and row[3].startswith("STEM|"):
        forms.update(x[1:-1] for x in tags if re.fullmatch(r"\((?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\)",x))
out={"surahs":37,"ayat":len(verses),"nouns":len(pos["N"]),"verbs":len(pos["V"]),"pronounOccurrences":counts["PRON"],"derivedForms":len(forms)}
assert out=={"surahs":37,"ayat":564,"nouns":446,"verbs":263,"pronounOccurrences":535,"derivedForms":8},out
print(json.dumps(out))
