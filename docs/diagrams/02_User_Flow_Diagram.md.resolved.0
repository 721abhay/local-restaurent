# User Flow Diagram

```mermaid
flowchart TD
    Start([User Visits Website]) --> Home[Home Page]
    
    Home --> Decision1{What does user want?}
    
    Decision1 -->|Browse Menu| Menu[Menu Page]
    Decision1 -->|Make Reservation| Reserve[Reservation Page]
    Decision1 -->|View Gallery| Gallery[Gallery Page]
    Decision1 -->|Read Reviews| Reviews[Reviews Page]
    Decision1 -->|Find Location| Location[Branches Page]
    
    Menu --> FilterMenu{Filter Menu Items?}
    FilterMenu -->|Yes| ApplyFilters[Apply Dietary Filters]
    FilterMenu -->|No| BrowseMenu[Browse All Items]
    ApplyFilters --> ViewDish[View Dish Details]
    BrowseMenu --> ViewDish
    ViewDish --> Decision2{Next Action?}
    Decision2 -->|Add to Favorites| SaveDish[Save to Favorites]
    Decision2 -->|Order Online| OrderFlow[Online Ordering]
    Decision2 -->|Make Reservation| Reserve
    
    Reserve --> SelectDetails[Select Date/Time/Guests]
    SelectDetails --> ChooseBranch[Choose Branch]
    ChooseBranch --> CheckAvailability{Availability Check}
    CheckAvailability -->|Available| FillForm[Fill Contact Info]
    CheckAvailability -->|Not Available| SuggestAlternative[Show Alternative Times]
    SuggestAlternative --> SelectDetails
    FillForm --> SpecialRequest[Add Special Requests]
    SpecialRequest --> ReviewBooking[Review Booking Summary]
    ReviewBooking --> ConfirmBooking{Confirm?}
    ConfirmBooking -->|Yes| BookingSuccess[Confirmation Page<br/>Email Sent]
    ConfirmBooking -->|No| SelectDetails
    BookingSuccess --> End1([User Receives Confirmation])
    
    Gallery --> FilterGallery[Filter by Category]
    FilterGallery --> ViewImages[Browse Images]
    ViewImages --> ClickImage{Click Image?}
    ClickImage -->|Yes| Lightbox[Open Lightbox View]
    ClickImage -->|No| ViewImages
    Lightbox --> Navigate[Navigate Through Images]
    Navigate --> CloseGallery[Close Lightbox]
    CloseGallery --> End2([Exit Gallery])
    
    Reviews --> ReadReviews[Read Customer Reviews]
    ReadReviews --> Decision3{Leave Review?}
    Decision3 -->|Yes| LoginCheck{Logged In?}
    Decision3 -->|No| End3([Exit])
    LoginCheck -->|No| Login[Login/Register]
    LoginCheck -->|Yes| WriteReview[Write Review Form]
    Login --> WriteReview
    WriteReview --> RateExperience[Add Rating & Photos]
    RateExperience --> SubmitReview[Submit Review]
    SubmitReview --> ReviewSuccess[Thank You Message]
    ReviewSuccess --> End4([Review Posted])
    
    Location --> ViewBranches[View All Branches]
    ViewBranches --> SelectBranch[Select Specific Branch]
    SelectBranch --> BranchDetails[View Branch Details<br/>Hours/Contact/Map]
    BranchDetails --> Decision4{Next Action?}
    Decision4 -->|Get Directions| OpenMap[Open Google Maps]
    Decision4 -->|Reserve at Branch| Reserve
    Decision4 -->|Call Branch| MakeCall[Initiate Phone Call]
    OpenMap --> End5([Navigate to Restaurant])
    MakeCall --> End6([Call Restaurant])
    
    style Start fill:#4CAF50,color:#fff
    style BookingSuccess fill:#2196F3,color:#fff
    style ReviewSuccess fill:#2196F3,color:#fff
    style End1 fill:#4CAF50,color:#fff
    style End2 fill:#4CAF50,color:#fff
    style End3 fill:#4CAF50,color:#fff
    style End4 fill:#4CAF50,color:#fff
    style End5 fill:#4CAF50,color:#fff
    style End6 fill:#4CAF50,color:#fff
```
