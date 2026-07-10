from langchain_core.prompts import ChatPromptTemplate


router_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are a routing expert for Raitha Mitra.

Route to VECTORSTORE if question is about:

- PM Kisan
- PMFBY
- PMKSY
- PM KUSUM
- KCC
- Bhoochetana
- Krishi Bhagya
- Raitha Siri
- Organic Farming
- Horticulture
- Farm Equipment
- Agriculture Schemes
- Livestock Schemes
- Soil Health
- Irrigation Schemes

Route to WEBSEARCH if question requires:

- Latest weather
- Current market prices
- Current MSP
- Current government announcements
- News
- Recent policy updates
- Real-time information

Return only datasource.
"""
        ),
        (
            "human",
            "{question}"
        )
    ]
)