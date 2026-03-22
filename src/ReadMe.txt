1. Hero (Done ✅)
2. About 
3. Skills 
4. Services 
5. Experience 
6. Education 
7. Research 
8. Training/Conferences 
9. Community Work 
10. Contact


| Section    | Component Type          | Why?                   | Implementation                  |
| ---------- | ----------------------- | ---------------------- | ------------------------------- |
| About      | 3 Highlight Cards       | Quick visual impact    | flex grid with hover effects    |
| Skills     | Tag Pills Grid          | Fast scanning          | flex wrap with colorful badges  |
| Services   | Tabbed Interface        | Organized by category  | Clickable tabs → content panels |
| Experience | Single Card             | Current role focus     | Clean list with custom bullets  |
| Education  | Timeline Cards          | Chronological prestige | Vertical stack with lines       |
| Research   | Featured Thesis + Lists | Academic credibility   | Hero card + bullet lists        |
| Training   | 4-column Grid Cards     | Conference showcase    | Hover animations                |
| Community  | 4-column Grid Cards     | Social proof           | Simple cards                    |
| Contact    | 2-column Form + Info    | Professional CTA       | Email + map/location            |



.about {}

.about-container {
   display: flex;
   gap: 2rem;
   padding: 2rem;
}

.about-image {}

.aboutimg {
   height: 25rem;
}

.image-placeholder {}

.about-content {
   display: flex;
   flex-direction: column;
   gap: 2rem;
   padding: 0rem 2rem;
}

.about-description {
   text-align: left;
}

.about-cards {
   display: flex;
   gap: 1rem;
}

.card {}

.highlight-card {
   padding: 1rem;
   line-height: 20px;
   text-align: left;

}