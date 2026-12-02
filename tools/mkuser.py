# Creates one Objective First user (Supabase admin API + fce_profiles row) and records the login in
# /home/box/private/objective-first.txt. The password is never printed.
# Usage: python3 tools/mkuser.py <username> "<Display name>" <student|teacher> [start_date] [--reuse-ket <ket_username>] [--diag file.json]
import json, os, re, secrets, subprocess, sys, urllib.request, datetime
args = sys.argv[1:]
u, name, role = args[0].lower(), args[1], args[2]
start = args[3] if len(args) > 3 and re.match(r'\d{4}-\d{2}-\d{2}$', args[3]) else None
reuse = args[args.index('--reuse-ket')+1] if '--reuse-ket' in args else None
diag = json.load(open(args[args.index('--diag')+1])) if '--diag' in args else None
env = dict(l.strip().split('=',1) for l in open('/home/box/private/objective-ielts.env') if '=' in l)
URL, SVC = env['SB_URL'].rstrip('/'), env['SB_SERVICE']
if reuse:
    pw = None
    for line in open('/home/box/private/objective-ket.txt'):
        m = re.search(rf'user: {re.escape(reuse)}\s+password: (\S+)', line)
        if m: pw = m.group(1)
    if not pw: raise SystemExit('no KET password for ' + reuse)
else:
    words = ['luna','tigre','pizza','nube','gato','rayo','mango','cohete','koala','robot','fuego','pato','sol','fresa','panda']
    pw = f"{secrets.choice(words)}-{secrets.choice(words)}-{''.join(secrets.choice('23456789') for _ in range(3))}"
email = f'{u}@objective-first.app'
req = urllib.request.Request(URL+'/auth/v1/admin/users', data=json.dumps({'email': email, 'password': pw, 'email_confirm': True}).encode(), headers={'apikey':SVC,'Authorization':'Bearer '+SVC,'Content-Type':'application/json'})
try: uid = json.load(urllib.request.urlopen(req))['id']
except urllib.error.HTTPError as e: raise SystemExit(e.read().decode())
q = lambda v: 'null' if v is None else "'" + str(v).replace("'", "''") + "'"
sql = f"insert into fce_profiles(id,role,display_name,exercises_per_week,start_date,diagnostic) values ('{uid}','{role}',{q(name)},5,{q(start)},{q(json.dumps(diag, ensure_ascii=False)) + '::jsonb' if diag else 'null'});"
if role == 'student': sql += f" update fce_settings set student_id = coalesce(student_id, '{uid}') where id = 1;"
open('/tmp/mku.sql','w').write(sql); out = subprocess.run(['./tools/sbq.sh','/tmp/mku.sql'],capture_output=True,text=True).stdout; os.remove('/tmp/mku.sql')
if 'error' in out.lower(): raise SystemExit('profile insert failed: ' + out)
path = '/home/box/private/objective-first.txt'
new = not os.path.exists(path)
with open(path,'a') as f:
    if new: f.write("Objective First - app logins\nApp: https://lalo0790.github.io/objective-first/\n(Usernames map to <user>@objective-first.app in Supabase Auth, same project as objective-ielts / objective-ket; tables prefixed fce_; signups disabled.)\n")
    label = 'Teacher login ' if role == 'teacher' else 'Student login '
    f.write(f"\n{name} (alta {datetime.date.today().isoformat()})\n{label} -> user: {u}     password: {pw}\n(Email: {email}{'; same password as KET user ' + reuse if reuse else ''}.)\n")
os.chmod(path, 0o600)
print('ok', u, role)
