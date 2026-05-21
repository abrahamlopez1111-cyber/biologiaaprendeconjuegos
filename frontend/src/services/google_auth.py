from google.oauth2 import id_token
from google.auth.transport import requests

GOOGLE_CLIENT_ID = "811672241354-q7cg3is9in0s47q8mqikhsk4tfso02al.apps.googleusercontent.com"

def verify_google_token(token: str):
    try:
        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            GOOGLE_CLIENT_ID
        )
        return idinfo
    except Exception:
        return None