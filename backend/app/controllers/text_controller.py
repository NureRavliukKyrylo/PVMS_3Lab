from fastapi import APIRouter
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from app.models.text_processor import remove_extra_spaces

router = APIRouter()

class TextRequest(BaseModel):
    string: str

class TextResponseData(BaseModel):
    message: str
    resultString: str

class TextResponse(BaseModel):
    data: TextResponseData

@router.post("/process-text", response_model=TextResponse)
async def process_text(request: TextRequest):
    try:
        # Validate input
        if request.string is None:
            raise ValueError("Input string must be provided")
        # Call model to process the string
        result = remove_extra_spaces(request.string)
        
        # Format response
        return TextResponse(
            data=TextResponseData(
                message="Text processed successfully",
                resultString=result
            )
        )
    except Exception as e:
        return JSONResponse(
            status_code=400,
            content={"error": str(e)}
        )