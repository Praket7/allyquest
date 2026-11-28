"""Validate the completeness and conservative meaning of the release-gate manifest.

A green CI result here means blockers are tracked, NOT that they are cleared.
"""
import json
from pathlib import Path
p=Path(__file__).resolve().parent
manifest=json.loads((p/"stage20-release-gates.json").read_text())
required={"clinical","education","ios","android","chromebook","desktop","rights","privacy","hosting","performance"}
gates=manifest["manualGates"]
assert {g["id"] for g in gates}==required
assert all(g["status"] in ("pending","verified") for g in gates)
assert all(g.get("owner") and g.get("requirement") for g in gates)
unresolved=[g["id"] for g in gates if g["status"]!="verified"]
assert manifest["releaseStatus"]=="blocked-pending-human-qualification" if unresolved else manifest["releaseStatus"]=="ready-for-release-review"
evidence={"release_ready":not unresolved,"pending":unresolved,"gate_count":len(gates),"note":"CI only establishes manifest consistency; gate sign-offs require independent evidence."}
(p/"stage20-release-evidence.json").write_text(json.dumps(evidence,indent=2)+"\n")
print(json.dumps(evidence,indent=2))
