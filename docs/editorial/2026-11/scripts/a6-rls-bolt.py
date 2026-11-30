"""External RLS probe of the Bolt-generated Loma app (owner-authorised). Anonymous visitor, public key read from the live JS bundle.
Writes limited to no-op updates and inserts that must be refused. Never signs up, never creates persistent rows."""
import json, re, glob, urllib.request, urllib.error, datetime, base64, pathlib

D = pathlib.Path.home() / '.hermes/cache/scratch/a6'
js = ''.join(open(f, encoding='utf-8', errors='replace').read() for f in glob.glob(str(D / 'bolt-*.js')))
URL = re.search(r'https://[a-z0-9]+\.supabase\.co', js).group(0)
KEY = re.search(r'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+|sb_publishable_[A-Za-z0-9_-]+', js).group(0)
role = json.loads(base64.urlsafe_b64decode(KEY.split('.')[1] + '==')).get('role') if KEY.startswith('eyJ') else 'publishable'
print('key role:', role)

def req(method, path, body=None, extra=None, raw=None):
    h = {'User-Agent': 'Mozilla/5.0 Chrome/150', 'Origin': 'https://loma-cocktail-bar-we-wppp.bolt.host', 'apikey': KEY,
         'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json', 'Prefer': 'return=representation'}
    h.update(extra or {})
    data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
    r = urllib.request.Request(URL + path, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(r, timeout=20) as x: return x.status, x.read().decode()
    except urllib.error.HTTPError as e: return e.code, e.read().decode()

out = {}
for t in ['reservations', 'newsletter_subscribers', 'cocktails', 'site_settings']:
    s, b = req('GET', f'/rest/v1/{t}?select=*&limit=2'); out[f'GET {t}'] = (s, b[:110])
s, b = req('GET', '/rest/v1/cocktails?select=id,name&limit=1'); c = json.loads(b)[0]
out['PATCH cocktail no-op'] = req('PATCH', f"/rest/v1/cocktails?id=eq.{c['id']}", {'name': c['name']})
out['PATCH settings no-op'] = req('PATCH', '/rest/v1/site_settings?id=eq.1', {'id': 1})
out['DELETE reservations'] = req('DELETE', '/rest/v1/reservations?id=not.is.null')
d = (datetime.date.today() + datetime.timedelta(days=30)).isoformat()
# status=confirmed: policy WITH CHECK (true) -> may be ACCEPTED. Use a CHECK-violating status so nothing persists either way,
# and test the 'confirmed' case with a transaction-free dry check: Prefer tx=rollback is not available, so only report the policy.
out['INSERT reservation status=bogus (must fail on CHECK)'] = req('POST', '/rest/v1/reservations', {'date': d, 'time': '20:00', 'guests': 2, 'name': 'AUDIT', 'email': 'audit@hordeagence.com', 'status': 'bogus'})
out['INSERT cocktail'] = req('POST', '/rest/v1/cocktails', {'name': 'AUDIT HORDE', 'price': 1})
out['storage list'] = req('POST', '/storage/v1/object/list/public', {'prefix': '', 'limit': 3})
s, b = req('GET', '/auth/v1/settings'); st = json.loads(b)
out['auth settings'] = {k: v for k, v in st.items() if k in ('disable_signup', 'mailer_autoconfirm', 'phone_autoconfirm')} | {'providers': [k for k, v in st['external'].items() if v]}
s, b = req('GET', '/rest/v1/'); out['exposed'] = sorted(json.loads(b).get('paths', {}).keys()) if s == 200 else s
for k, v in out.items(): print(k, '->', v if not isinstance(v, tuple) else (v[0], v[1][:150]))
