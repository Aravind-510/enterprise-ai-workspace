from fastapi import HTTPException

class NotFoundException(HTTPException):

    def __init__(self):

        super().__init__(404,"Not Found")