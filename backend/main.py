from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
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
    allow_origins=["http://localhost:5173"],allow_origins=[
    "http://localhost:5173",
    "https://universal-ai-marketing.vercel.app"
],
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

    Generate 10 practical marketing tips.
    Write in {request.language}.
    Use numbered points.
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
# FEATURE 2: SOCIAL MEDIA CAPTIONS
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

    Generate 5 creative social media captions.
    Include emojis and calls to action.
    Write in {request.language}.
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
    # =====================================
# FEATURE 3: AI HASHTAG GENERATOR
# =====================================

class HashtagRequest(BaseModel):
    businessType: str
    product: str
    platform: str = "Instagram"
    language: str = "English"


@app.post("/generate-hashtags")
def generate_hashtags(request: HashtagRequest):

    prompt = f"""
    Act as a social media marketing expert.

    Business Type: {request.businessType}
    Product: {request.product}
    Platform: {request.platform}

    Generate 20 relevant and creative hashtags.
    Include popular, niche and product-specific hashtags.

    Write in {request.language}.
    Return hashtags in an easy-to-copy format.
    """

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "hashtags": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Hashtag generation failed: {str(e)}"
        )
    # =====================================
# FEATURE 4: AD HEADLINE GENERATOR
# =====================================

class AdHeadlineRequest(BaseModel):
    businessType: str
    product: str
    targetAudience: str
    platform: str = "Google Ads"
    language: str = "English"


@app.post("/generate-ad-headlines")
def generate_ad_headlines(request: AdHeadlineRequest):

    prompt = f"""
    Act as a professional advertising copywriter.

    Business Type: {request.businessType}
    Product: {request.product}
    Target Audience: {request.targetAudience}
    Platform: {request.platform}

    Generate 10 attractive and persuasive advertisement headlines.

    Make them:
    - Creative and attention-grabbing
    - Relevant to the target audience
    - Short and memorable
    - Suitable for the selected platform

    Write in {request.language}.
    Use a numbered list.
    """

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "headlines": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Ad headline generation failed: {str(e)}"
        )
    # =====================================
# FEATURE 5: AI BUSINESS GROWTH TIPS
# =====================================

class BusinessGrowthRequest(BaseModel):
    businessType: str
    businessName: str
    product: str
    targetAudience: str
    language: str = "English"


@app.post("/business-growth-tips")
def business_growth_tips(request: BusinessGrowthRequest):

    prompt = f"""
    Act as an experienced business growth consultant.

    Business Name: {request.businessName}
    Business Type: {request.businessType}
    Product: {request.product}
    Target Audience: {request.targetAudience}

    Generate 10 practical business growth recommendations.

    Cover:
    1. Increasing sales
    2. Attracting new customers
    3. Customer retention
    4. Brand awareness
    5. Digital marketing
    6. Customer satisfaction
    7. Business expansion
    8. Partnerships
    9. Competitive advantage
    10. Long-term growth

    Give specific and actionable suggestions.

    Write in {request.language}.
    Use simple language and numbered points.
    """

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "growthTips": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Business growth tips failed: {str(e)}"
        )
    # =====================================
# MODULE 3: AI ADVERTISEMENT SUMMARY
# =====================================

class AdvertisementSummaryRequest(BaseModel):
    text: str
    language: str = "English"


@app.post("/advertisement-summary")
def advertisement_summary(request: AdvertisementSummaryRequest):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Advertisement text cannot be empty."
        )

    prompt = f"""
    Act as an expert digital marketing analyst.

    Analyze the following advertisement:

    {request.text}

    Generate a detailed advertisement summary in {request.language}.

    Include these sections:

    1. Advertisement Summary
    2. Main Product or Service
    3. Target Audience
    4. Important Offers
    5. Main Advertising Message
    6. Call to Action
    7. Marketing Strengths
    8. Suggestions for Improvement

    Use simple language and clear headings.
    Do not invent information that is not present.
    """

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        return {
            "success": True,
            "summary": response.output_text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Advertisement summary failed: {str(e)}"
        )
    # =====================================
# MODULE 4: CUSTOMER SEGMENTATION
# =====================================

def calculate_distance(point, center):
    return math.sqrt(
        sum((point[i] - center[i]) ** 2 for i in range(len(point)))
    )


def perform_kmeans(data, k=3):

    # Normalize data so income does not dominate clustering
    columns = list(zip(*data))

    means = [
        sum(column) / len(column)
        for column in columns
    ]

    stds = []

    for column, mean in zip(columns, means):
        variance = sum(
            (value - mean) ** 2 for value in column
        ) / len(column)

        std = math.sqrt(variance)
        stds.append(std if std > 0 else 1)

    normalized = [
        [
            (row[i] - means[i]) / stds[i]
            for i in range(len(row))
        ]
        for row in data
    ]

    # Select initial centers
    centers = [normalized[0]]

    while len(centers) < k:

        distances = [
            min(
                calculate_distance(point, center)
                for center in centers
            )
            for point in normalized
        ]

        next_index = distances.index(max(distances))
        centers.append(normalized[next_index])

    assignments = []

    for _ in range(100):

        assignments = []

        for point in normalized:
            distances = [
                calculate_distance(point, center)
                for center in centers
            ]

            assignments.append(distances.index(min(distances)))

        new_centers = []

        for cluster in range(k):

            cluster_points = [
                normalized[i]
                for i in range(len(normalized))
                if assignments[i] == cluster
            ]

            if not cluster_points:
                new_centers.append(centers[cluster])
                continue

            new_center = [
                sum(point[j] for point in cluster_points)
                / len(cluster_points)
                for j in range(len(data[0]))
            ]

            new_centers.append(new_center)

        if all(
            calculate_distance(centers[i], new_centers[i]) < 0.0001
            for i in range(k)
        ):
            centers = new_centers
            break

        centers = new_centers

    return assignments


class CustomerSegmentationError(Exception):
    pass


@app.post("/customer-segmentation/upload")
async def customer_segmentation_upload(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a CSV file."
        )

    try:
        contents = await file.read()

        text = contents.decode("utf-8-sig")

        reader = csv.DictReader(io.StringIO(text))

        required_columns = [
            "CustomerID",
            "Age",
            "AnnualIncome",
            "SpendingScore"
        ]

        if not reader.fieldnames:
            raise HTTPException(
                status_code=400,
                detail="CSV file is empty."
            )

        available_columns = [
            name.strip() for name in reader.fieldnames
        ]

        missing_columns = [
            column for column in required_columns
            if column not in available_columns
        ]

        if missing_columns:
            raise HTTPException(
                status_code=400,
                detail="Missing CSV columns: " +
                ", ".join(missing_columns)
            )

        customers = []

        for row in reader:

            try:
                customer = {
                    "CustomerID": row["CustomerID"].strip(),
                    "Age": float(row["Age"]),
                    "AnnualIncome": float(row["AnnualIncome"]),
                    "SpendingScore": float(row["SpendingScore"])
                }

                if not all(
                    math.isfinite(customer[key])
                    for key in ["Age", "AnnualIncome", "SpendingScore"]
                ):
                    continue

                customers.append(customer)

            except (ValueError, TypeError, AttributeError):
                continue

        if len(customers) < 3:
            raise HTTPException(
                status_code=400,
                detail="Please provide at least 3 valid customer records."
            )

        # Prepare data for K-Means
        data = [
            [
                customer["Age"],
                customer["AnnualIncome"],
                customer["SpendingScore"]
            ]
            for customer in customers
        ]

        # Perform K-Means clustering
        assignments = perform_kmeans(data, 3)

        # Attach cluster numbers
        for i, customer in enumerate(customers):
            customer["Segment"] = assignments[i]

        # Build customer group profiles
        profiles = []

        for segment in range(3):

            group = [
                customer for customer in customers
                if customer["Segment"] == segment
            ]

            if not group:
                continue

            count = len(group)

            average_age = sum(
                c["Age"] for c in group
            ) / count

            average_income = sum(
                c["AnnualIncome"] for c in group
            ) / count

            average_spending = sum(
                c["SpendingScore"] for c in group
            ) / count

            if average_spending >= 70:
                name = "High Value Customers"
                description = (
                    "Customers with high spending behaviour."
                )
                recommendation = (
                    "Offer loyalty rewards, premium products "
                    "and exclusive discounts."
                )

            elif average_spending >= 40:
                name = "Regular Customers"
                description = (
                    "Customers with moderate spending behaviour."
                )
                recommendation = (
                    "Use personalized promotions, bundle offers "
                    "and product recommendations."
                )

            else:
                name = "Low Spending Customers"
                description = (
                    "Customers with lower spending behaviour."
                )
                recommendation = (
                    "Use special offers, introductory discounts "
                    "and customer engagement campaigns."
                )

            profiles.append({
                "segment": segment,
                "name": name,
                "description": description,
                "customer_count": count,
                "average_age": round(average_age, 2),
                "average_income": round(average_income, 2),
                "average_spending_score": round(average_spending, 2),
                "marketing_recommendation": recommendation
            })

        return {
            "success": True,
            "message": "Customer segmentation completed successfully!",
            "customers": customers,
            "segment_profiles": profiles
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Customer segmentation failed: {str(e)}"
        )
    # =====================================
# MODULE 2: ADVANCED AI CONTENT GENERATOR
# =====================================

class ContentGenerationRequest(BaseModel):
    topic: str
    language: str = "English"
    contentType: str = "Instagram Caption"
    tone: str = "Professional"
    audience: str = "General Customers"


@app.post("/generate-content")
def generate_content(request: ContentGenerationRequest):

    prompt = f"""
You are an expert digital marketing content creator.

Create marketing content using these details:

Topic/Product: {request.topic}
Language: {request.language}
Content Format: {request.contentType}
Tone: {request.tone}
Target Audience: {request.audience}

Generate:

1. MAIN CONTENT
Create attractive, engaging and useful marketing content.

2. HASHTAGS
Generate 10 relevant social media hashtags.

3. CALL TO ACTION
Generate 5 persuasive call-to-action suggestions.

4. SEO KEYWORDS
Generate 10 relevant SEO keywords.

IMPORTANT:
- Write everything in {request.language}.
- Match the selected tone.
- Focus on the selected target audience.
- Avoid irrelevant information.
- Return valid JSON only.
- Do not use Markdown code fences.

Use this exact JSON structure:

{{
    "content": "Main marketing content",
    "hashtags": "#hashtag1 #hashtag2",
    "call_to_action": "CTA suggestions",
    "seo_keywords": "keyword1, keyword2"
}}
"""

    try:
        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt
        )

        result_text = response.output_text.strip()

        # Remove Markdown code fences if present
        if result_text.startswith("```"):
            result_text = result_text.replace("```json", "", 1)
            result_text = result_text.replace("```", "").strip()

        result = json.loads(result_text)

        return {
            "success": True,
            "content": result.get("content", ""),
            "hashtags": result.get("hashtags", ""),
            "call_to_action": result.get("call_to_action", ""),
            "seo_keywords": result.get("seo_keywords", "")
        }

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="AI returned an invalid response. Please try again."
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Content generation failed: {str(e)}"
        )