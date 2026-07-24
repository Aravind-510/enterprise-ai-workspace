from fastapi import APIRouter

from app.rag.analytics import KnowledgeAnalytics


router = APIRouter(

    prefix="/api/v1/rag",

    tags=["Knowledge Analytics"]

)


analytics = KnowledgeAnalytics()



@router.get("/analytics")
def get_analytics():


    return analytics.dashboard()