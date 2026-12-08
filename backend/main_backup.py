from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import os
import csv
import math
import io

from pathlib import Path
from dotenv import load_dotenv
from google import genai


# =====================================
# LOAD GEMINI API KEY
# =====================================

load_dotenv(Path(__file__).with_name(".env"))

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("Gemini API key missing. Check backend/.env")

client = genai.Client(api_key=api_key)


# =====================================
# CREATE FASTAPI APPLICATION
# =====================================

app = FastAPI(
    title="Universal AI Marketing Assistant",
    description="AI-powered Digital Marketing Platform",
    version="2.0.0"
)


# =====================================
# ENABLE FRONTEND CONNECTION
# =====================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================
# HOME ROUTE
# =====================================

@app.get("/")
def home():
    return {
        "message": "Welcome to Universal AI Marketing Assistant",
        "status": "Backend is running successfully"
    }


# =====================================
# HEALTH CHECK
# =====================================

@app.get("/health")
def health():
    return {"status": "healthy"}


# =====================================
# DISPLAY MODULES
# =====================================

@app.get("/modules")
def modules():
    return {
        "modules": [
            "AI Marketing Assistant",
            "AI Content Generator",
            "Advertisement Text Extractor",
            "Customer Segmentation",
            "Campaign Performance Analyzer"
        ]
    }


# =====================================
# MODULE 1: ADVANCED AI MARKETING ASSISTANT
# =====================================

class MarketingRequest(BaseModel):
    businessName: str
    businessType: str
    product: str
    targetAudience: str
    marketingGoal: str
    language: str = "English"


@app.post("/marketing-assistant")
def marketing_assistant(request: MarketingRequest):

    try:
        language = request.language or "English"

        prompt = f"""
You are an expert AI Marketing Strategist,
Business Consultant and Digital Growth Specialist.

Create a highly detailed, practical and personalized
marketing strategy for this business.

BUSINESS DETAILS:

Business Name: {request.businessName}
Business Category: {request.businessType}
Product or Service: {request.product}
Target Audience: {request.targetAudience}
Marketing Goal: {request.marketingGoal}

OUTPUT LANGUAGE: {language}

IMPORTANT LANGUAGE RULES:
- Write the entire strategy in {language}.
- Use natural and professional language.
- Avoid unnecessary English words.
- Use simple language that business owners can understand.

Create the following sections:

1. BUSINESS OVERVIEW
- Business introduction
- Product and service explanation
- Unique selling proposition
- Market opportunities

2. SWOT ANALYSIS
- Strengths
- Weaknesses
- Opportunities
- Threats

3. CUSTOMER ANALYSIS
- Ideal customer profile
- Customer interests
- Customer needs
- Buying behaviour
- Customer pain points
- Customer engagement methods

4. COMPETITOR STRATEGY
- Competitor research methods
- Differentiation strategy
- Competitive advantages
- Customer retention methods

Do not invent real competitor names or research findings.

5. MARKETING GOALS
- Short-term goals
- Long-term goals
- Brand awareness
- Customer acquisition
- Sales growth

6. DIGITAL MARKETING PLATFORMS
Evaluate:
- Instagram
- Facebook
- YouTube
- WhatsApp
- Google Search
- LinkedIn
- Pinterest

Recommend only suitable platforms and explain why.

7. CONTENT MARKETING
Provide at least 10 practical content ideas.
Include:
- Educational posts
- Promotional posts
- Reels and videos
- Customer testimonials
- Behind-the-scenes content

8. ADVERTISEMENT STRATEGY
Generate:
- Five advertisement ideas
- Three sample headlines
- Promotional messages
- Call-to-action suggestions
- Paid advertising recommendations

9. MARKETING BUDGET
Suggest percentage-based allocation for:
- Social media advertising
- Content creation
- SEO
- Influencer marketing
- Promotions

Make sure the total equals exactly 100%.
Explain that the budget is illustrative.

10. SEO STRATEGY
- Keyword ideas
- Website optimization
- Local SEO
- Search visibility
- Content optimization

Do not invent keyword search volumes.

11. 30-DAY MARKETING ACTION PLAN
Divide the plan into:
- Week 1: Research and preparation
- Week 2: Content creation
- Week 3: Marketing campaigns
- Week 4: Performance improvement

Give practical daily or weekly actions.

12. PERFORMANCE MEASUREMENT
Suggest important KPIs:
- Website traffic
- Social media engagement
- Leads
- Conversion rate
- Customer acquisition cost
- Sales growth

13. GROWTH RECOMMENDATIONS
- Customer retention ideas
- Brand-building methods
- Partnership opportunities
- Marketing automation
- Future growth opportunities

FINAL INSTRUCTIONS:
- Give specific recommendations for this business.
- Avoid generic advice.
- Use clear headings and bullet points.
- Include realistic examples.
- Clearly identify assumptions.
- Do not claim that estimated results are guaranteed.
- Make the strategy detailed, useful and actionable.
"""

        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "message": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Marketing strategy generation failed: {str(e)}"
        )
    # =====================================
# FEATURE 1: AI MARKETING TIPS
# =====================================

class MarketingTipsRequest(BaseModel):
    businessType: str
    product: str
    language: str = "English"


@app.post("/marketing-tips")
def marketing_tips(request: MarketingTipsRequest):

    prompt = f"""
    Act as a helpful marketing expert.

    Business Type: {request.businessType}
    Product: {request.product}

    Generate 10 simple and practical marketing tips
    to promote this business.

    Write in {request.language}.
    Use easy language and numbered points.
    """

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "tips": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Marketing tips failed: {str(e)}"
        )
    # =====================================
# FEATURE 2: SOCIAL MEDIA CAPTION GENERATOR
# =====================================

class CaptionRequest(BaseModel):
    businessType: str
    product: str
    platform: str = "Instagram"
    language: str = "English"


@app.post("/generate-caption")
def generate_caption(request: CaptionRequest):

    prompt = f"""
    Act as a professional social media marketing expert.

    Business Type: {request.businessType}
    Product: {request.product}
    Platform: {request.platform}

    Generate 5 attractive and creative social media captions.
    Include suitable emojis and a call to action.

    Write in {request.language}.
    Use clear and engaging language.
    """

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "captions": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Caption generation failed: {str(e)}"
        )