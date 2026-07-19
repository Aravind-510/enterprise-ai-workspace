from jose import jwt

from datetime import datetime,timedelta

SECRET="mysecret"

def create_token(data):

    expire=datetime.utcnow()+timedelta(minutes=30)

    payload=data.copy()

    payload.update({"exp":expire})

    return jwt.encode(payload,SECRET,algorithm="HS256")