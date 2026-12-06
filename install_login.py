from pathlib import Path
p=Path('src/App.jsx')
s=p.read_text()
a='<div className="avatar">BI</div>'
if a not in s or '<AccountWorkspace/>' not in s: raise SystemExit('Unexpected App.jsx layout; no changes made.')
p.write_text(s.replace('<AccountWorkspace/>','',1).replace(a,'<AccountWorkspace/>',1))
