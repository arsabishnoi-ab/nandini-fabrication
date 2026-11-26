/**
 * Sample layout only. These are not real customers.
 * One Sample label covers the whole list.
 * Do not call these Google reviews and do not add review schema.
 */
const reviews = [
  {
    "name": "Asha Iyer",
    "place": "Jayanagar",
    "rating": 3,
    "date": "2026-11-25",
    "quote": "The stair railing was fitted cleanly and the glass line looks straight.",
    "color": "#1a73e8"
  },
  {
    "name": "Ravi Jain",
    "place": "JP Nagar",
    "rating": 5,
    "date": "2026-11-23",
    "quote": "Balcony ka glass strong hai. Haath rakhne pe hilta nahi.",
    "color": "#d93025"
  },
  {
    "name": "Meera Murthy",
    "place": "Banashankari",
    "rating": 5,
    "date": "2026-11-21",
    "quote": "ಮೇನ್ ಗೇಟ್ ಲಾಕ್ ಸರಿಯಾಗಿ ಬೀಳುತ್ತೆ, ಅರ್ಧ ತೆರೆದು ಬಿಡುವುದಿಲ್ಲ.",
    "color": "#f9ab00"
  },
  {
    "name": "Kiran Menon",
    "place": "Basavanagudi",
    "rating": 4,
    "date": "2026-11-19",
    "quote": "Name board letters are even and the plate sits flat on the wall.",
    "color": "#188038"
  },
  {
    "name": "Divya Krishnan",
    "place": "Malleswaram",
    "rating": 5,
    "date": "2026-11-17",
    "quote": "Seedhi ka railing saaf fit hua hai. Glass seedha dikhta hai.",
    "color": "#9334e6"
  },
  {
    "name": "Suresh Joshi",
    "place": "Rajajinagar",
    "rating": 5,
    "date": "2026-11-15",
    "quote": "ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಗಟ್ಟಿಯಾಗಿದೆ. ಕೈ ಇಟ್ಟರೆ ಅಲ್ಲಾಡುವುದಿಲ್ಲ.",
    "color": "#e37400"
  },
  {
    "name": "Pooja Urs",
    "place": "Indiranagar",
    "rating": 4,
    "date": "2026-11-13",
    "quote": "The main gate closes flush and the latch sits properly.",
    "color": "#007b83"
  },
  {
    "name": "Arun Pereira",
    "place": "Koramangala",
    "rating": 5,
    "date": "2026-11-11",
    "quote": "Name board ke akshar same line mein hain. Deewar pe chipka hua hai.",
    "color": "#a142f4"
  },
  {
    "name": "Lakshmi Poojary",
    "place": "HSR Layout",
    "rating": 5,
    "date": "2026-11-09",
    "quote": "ಮೆಟ್ಟಿಲಿನ ರೇಲಿಂಗ್ ಚೆನ್ನಾಗಿ ಫಿಟ್ ಆಗಿದೆ. ಗ್ಲಾಸ್ ನೇರವಾಗಿ ಕಾಣುತ್ತೆ.",
    "color": "#c5221f"
  },
  {
    "name": "Naveen Reddy",
    "place": "BTM Layout",
    "rating": 4,
    "date": "2026-11-07",
    "quote": "Balcony glass is steady. It does not shake when you hold the rail.",
    "color": "#1967d2"
  },
  {
    "name": "Anita Patil",
    "place": "Whitefield",
    "rating": 3,
    "date": "2026-11-05",
    "quote": "Main gate ka lock theek baithta hai aur patta seedha band hota hai.",
    "color": "#1a73e8"
  },
  {
    "name": "Harish Pinto",
    "place": "Marathahalli",
    "rating": 5,
    "date": "2026-11-03",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಅಕ್ಷರಗಳು ಸಮನಾಗಿವೆ. ಗೋಡೆಗೆ ಚಪ್ಪಟೆಯಾಗಿ ಕೂತಿದೆ.",
    "color": "#d93025"
  },
  {
    "name": "Kavya Singh",
    "place": "Electronic City",
    "rating": 4,
    "date": "2026-11-01",
    "quote": "They measured our stair before cutting the stainless pipe.",
    "color": "#f9ab00"
  },
  {
    "name": "Manoj Chowdhury",
    "place": "Hebbal",
    "rating": 5,
    "date": "2026-10-30",
    "quote": "Balcony se bahar ka view saaf hai aur rail pakadne mein mazboot hai.",
    "color": "#188038"
  },
  {
    "name": "Deepa Ali",
    "place": "Yelahanka",
    "rating": 5,
    "date": "2026-10-28",
    "quote": "ಗೇಟ್ ವೆಲ್ಡಿಂಗ್ ಸ್ವಚ್ಛವಾಗಿದೆ.",
    "color": "#9334e6"
  },
  {
    "name": "Sanjay Pai",
    "place": "Yeshwanthpur",
    "rating": 4,
    "date": "2026-10-26",
    "quote": "The name board was fixed without marks on the paint.",
    "color": "#e37400"
  },
  {
    "name": "Rekha Agarwal",
    "place": "Nagarbhavi",
    "rating": 5,
    "date": "2026-10-24",
    "quote": "Kaam se pehle unhone seedhi nap li thi.",
    "color": "#007b83"
  },
  {
    "name": "Vinod Kamat",
    "place": "Bannerghatta Road",
    "rating": 5,
    "date": "2026-10-22",
    "quote": "ಬಾಲ್ಕನಿಯಿಂದ ಹೊರಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತೆ, ರೇಲ್ ಹಿಡಿದರೆ ಗಟ್ಟಿಯಾಗಿದೆ.",
    "color": "#a142f4"
  },
  {
    "name": "Shilpa Kunder",
    "place": "Kalasipalyam",
    "rating": 4,
    "date": "2026-10-20",
    "quote": "Welding on the gate frame is neat and the leaf does not drag.",
    "color": "#c5221f"
  },
  {
    "name": "Prakash Nair",
    "place": "Chickpet",
    "rating": 5,
    "date": "2026-10-18",
    "quote": "Name board lagate waqt paint ko nuksan nahi hua.",
    "color": "#1967d2"
  },
  {
    "name": "Farhan Khan",
    "place": "Cottonpet",
    "rating": 3,
    "date": "2026-10-16",
    "quote": "ಕೆಲಸಕ್ಕೆ ಮುಂಚೆ ಮೆಟ್ಟಿಲನ್ನು ಅಳತೆ ಮಾಡಿದರು.",
    "color": "#1a73e8"
  },
  {
    "name": "Neha Sharma",
    "place": "Chamarajpet",
    "rating": 4,
    "date": "2026-10-14",
    "quote": "The balcony front gives a clear view and the steel posts feel firm.",
    "color": "#d93025"
  },
  {
    "name": "Imran Pillai",
    "place": "Shivajinagar",
    "rating": 5,
    "date": "2026-10-12",
    "quote": "Gate ki welding saaf hai, koi extra dhaaga nahi dikhta.",
    "color": "#f9ab00"
  },
  {
    "name": "Sowmya Fernandes",
    "place": "Frazer Town",
    "rating": 5,
    "date": "2026-10-10",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಹಾಕುವಾಗ ಗೋಡೆಯ ಬಣ್ಣಕ್ಕೆ ಕೆಡು ಆಗಿಲ್ಲ.",
    "color": "#188038"
  },
  {
    "name": "Karthik Deshpande",
    "place": "Ulsoor",
    "rating": 4,
    "date": "2026-10-08",
    "quote": "The handrail height feels right on both the flight and the landing.",
    "color": "#9334e6"
  },
  {
    "name": "Bhavana Setty",
    "place": "Vijayanagar",
    "rating": 5,
    "date": "2026-10-06",
    "quote": "Balcony glass frame ko scratch kiye bina set hua.",
    "color": "#e37400"
  },
  {
    "name": "Joseph Rao",
    "place": "Kengeri",
    "rating": 5,
    "date": "2026-10-04",
    "quote": "ಗೇಟ್ ನೆಲಕ್ಕೆ ಉಜ್ಜುವುದಿಲ್ಲ.",
    "color": "#007b83"
  },
  {
    "name": "Anitha Naik",
    "place": "RR Nagar",
    "rating": 4,
    "date": "2026-10-02",
    "quote": "Letters on the name board are the size we asked for.",
    "color": "#a142f4"
  },
  {
    "name": "Rahul Gowda",
    "place": "Uttarahalli",
    "rating": 5,
    "date": "2026-09-30",
    "quote": "Handrail ki unchai seedhi aur landing dono pe theek hai.",
    "color": "#c5221f"
  },
  {
    "name": "Fathima Hegde",
    "place": "Kumaraswamy Layout",
    "rating": 5,
    "date": "2026-09-28",
    "quote": "ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಫ್ರೇಮ್‌ಗೆ ಗೀರು ಬೀಳದಂತೆ ಹಾಕಿದ್ದಾರೆ.",
    "color": "#1967d2"
  },
  {
    "name": "Shruti Bhat",
    "place": "Padmanabhanagar",
    "rating": 3,
    "date": "2026-09-26",
    "quote": "The gate looks straight and it shuts without a hard push.",
    "color": "#1a73e8"
  },
  {
    "name": "Abhishek Das",
    "place": "Girinagar",
    "rating": 5,
    "date": "2026-09-24",
    "quote": "Akshar usi size ke hain jo humne manga tha.",
    "color": "#d93025"
  },
  {
    "name": "Preethi Banerjee",
    "place": "Basaveshwaranagar",
    "rating": 5,
    "date": "2026-09-22",
    "quote": "ಹ್ಯಾಂಡ್‌ರೇಲ್ ಎತ್ತರ ಮೆಟ್ಟಿಲಿಗೂ ಲ್ಯಾಂಡಿಂಗ್‌ಗೂ ಸರಿಯಾಗಿದೆ.",
    "color": "#f9ab00"
  },
  {
    "name": "Mohammed Hussain",
    "place": "Mahalakshmi Layout",
    "rating": 4,
    "date": "2026-09-20",
    "quote": "Glass on the balcony was set without scratching the window frame.",
    "color": "#188038"
  },
  {
    "name": "Sneha Acharya",
    "place": "Mathikere",
    "rating": 5,
    "date": "2026-09-18",
    "quote": "Gate zameen pe ghishta nahi hai.",
    "color": "#9334e6"
  },
  {
    "name": "Vikram Thomas",
    "place": "Sanjay Nagar",
    "rating": 5,
    "date": "2026-09-16",
    "quote": "ಅಕ್ಷರಗಳ ಗಾತ್ರ ನಾವು ಕೇಳಿದಷ್ಟೇ ಇದೆ.",
    "color": "#e37400"
  },
  {
    "name": "Padma Bhandary",
    "place": "RT Nagar",
    "rating": 4,
    "date": "2026-09-14",
    "quote": "Clamps on the glass stair are tight and the panels sit even.",
    "color": "#007b83"
  },
  {
    "name": "Arjun Shetty",
    "place": "Kalyan Nagar",
    "rating": 5,
    "date": "2026-09-12",
    "quote": "Balcony ka rail slab pe wahi jagah laga hai jahan humne kaha tha.",
    "color": "#a142f4"
  },
  {
    "name": "Keerthi Kulkarni",
    "place": "Hennur",
    "rating": 5,
    "date": "2026-09-10",
    "quote": "ಮೇನ್ ಗೇಟ್ ನೇರವಾಗಿದೆ, ಸ್ವಲ್ಪ ತಳ್ಳಿದರೆ ಸಾಕು.",
    "color": "#c5221f"
  },
  {
    "name": "Sunil D'Souza",
    "place": "Banaswadi",
    "rating": 4,
    "date": "2026-09-08",
    "quote": "The name board sits straight above the entrance.",
    "color": "#1967d2"
  },
  {
    "name": "Ayesha Verma",
    "place": "KR Puram",
    "rating": 3,
    "date": "2026-09-06",
    "quote": "Seedhi ke glass panels barabar hain aur clamp tight hain.",
    "color": "#1a73e8"
  },
  {
    "name": "Raghav Naidu",
    "place": "Hoodi",
    "rating": 5,
    "date": "2026-09-04",
    "quote": "ಬಾಲ್ಕನಿ ರೇಲ್ ನಾವು ಹೇಳಿದ ಜಾಗದಲ್ಲೇ ಸ್ಲ್ಯಾಬ್‌ಗೆ ಕೂತಿದೆ.",
    "color": "#d93025"
  },
  {
    "name": "Chitra Lobo",
    "place": "Varthur",
    "rating": 4,
    "date": "2026-09-02",
    "quote": "They finished the main gate after the compound wall was ready.",
    "color": "#f9ab00"
  },
  {
    "name": "Nithin Kamath",
    "place": "Sarjapur Road",
    "rating": 5,
    "date": "2026-08-31",
    "quote": "Name board darwaze ke upar seedha laga hai.",
    "color": "#188038"
  },
  {
    "name": "Lavanya Gupta",
    "place": "Bellandur",
    "rating": 5,
    "date": "2026-08-29",
    "quote": "ಮೆಟ್ಟಿಲಿನ ಗ್ಲಾಸ್ ಪ್ಯಾನೆಲ್ ಸಮವಾಗಿದೆ, ಕ್ಲಾಂಪ್ ಬಿಗಿಯಾಗಿದೆ.",
    "color": "#9334e6"
  },
  {
    "name": "Syed Hegde",
    "place": "Arekere",
    "rating": 4,
    "date": "2026-08-27",
    "quote": "The balcony rail was fixed to the slab the way we asked.",
    "color": "#e37400"
  },
  {
    "name": "Meghana Salian",
    "place": "Hulimavu",
    "rating": 5,
    "date": "2026-08-25",
    "quote": "Main gate seedha hai aur halka sa dhakka kaafi hai.",
    "color": "#007b83"
  },
  {
    "name": "Dinesh Iyer",
    "place": "Begur",
    "rating": 5,
    "date": "2026-08-23",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಬಾಗಿಲ ಮೇಲೆ ನೇರವಾಗಿ ಕೂತಿದೆ.",
    "color": "#a142f4"
  },
  {
    "name": "Leela Jain",
    "place": "Bommanahalli",
    "rating": 4,
    "date": "2026-08-21",
    "quote": "The bend in the rail follows the turn of our staircase.",
    "color": "#c5221f"
  },
  {
    "name": "Varun Murthy",
    "place": "Jalahalli",
    "rating": 5,
    "date": "2026-08-19",
    "quote": "Poori balcony ka glass ek line mein hai.",
    "color": "#1967d2"
  },
  {
    "name": "Asha Menon",
    "place": "Peenya",
    "rating": 3,
    "date": "2026-08-17",
    "quote": "ಗೇಟ್ ಬಣ್ಣ ಮನೆಯ ಮುಂಭಾಗಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗಿದೆ.",
    "color": "#1a73e8"
  },
  {
    "name": "Ravi Krishnan",
    "place": "Nandini Layout",
    "rating": 4,
    "date": "2026-08-15",
    "quote": "They cleaned the wall after fixing the name board.",
    "color": "#d93025"
  },
  {
    "name": "Meera Joshi",
    "place": "Sahakar Nagar",
    "rating": 5,
    "date": "2026-08-13",
    "quote": "Mod wali railing hamari seedhi ke hisaab se ghumi hui hai.",
    "color": "#f9ab00"
  },
  {
    "name": "Kiran Urs",
    "place": "Jakkur",
    "rating": 5,
    "date": "2026-08-11",
    "quote": "ಇಡೀ ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಒಂದೇ ಲೈನ್‌ನಲ್ಲಿದೆ.",
    "color": "#188038"
  },
  {
    "name": "Divya Pereira",
    "place": "Thanisandra",
    "rating": 4,
    "date": "2026-08-09",
    "quote": "The steel gate colour matches the rest of the front.",
    "color": "#9334e6"
  },
  {
    "name": "Suresh Poojary",
    "place": "Nagawara",
    "rating": 5,
    "date": "2026-08-07",
    "quote": "Board lagane ke baad unhone deewar saaf kar di.",
    "color": "#e37400"
  },
  {
    "name": "Pooja Reddy",
    "place": "Horamavu",
    "rating": 5,
    "date": "2026-08-05",
    "quote": "ತಿರುವಿನ ರೇಲಿಂಗ್ ನಮ್ಮ ಮೆಟ್ಟಿಲಿಗೆ ತಕ್ಕಂತೆ ಬಾಗಿದೆ.",
    "color": "#007b83"
  },
  {
    "name": "Arun Patil",
    "place": "Kammanahalli",
    "rating": 4,
    "date": "2026-08-03",
    "quote": "From the balcony the glass line looks level across the whole front.",
    "color": "#a142f4"
  },
  {
    "name": "Lakshmi Pinto",
    "place": "Domlur",
    "rating": 5,
    "date": "2026-08-01",
    "quote": "Gate ka rang ghar ke front ke saath milta hai.",
    "color": "#c5221f"
  },
  {
    "name": "Naveen Singh",
    "place": "Jeevanbhimanagar",
    "rating": 5,
    "date": "2026-07-30",
    "quote": "ಬೋರ್ಡ್ ಹಾಕಿದ ಮೇಲೆ ಗೋಡೆ ಸ್ವಚ್ಛ ಮಾಡಿದರು.",
    "color": "#1967d2"
  },
  {
    "name": "Anita Chowdhury",
    "place": "CV Raman Nagar",
    "rating": 3,
    "date": "2026-07-28",
    "quote": "Pipe joints on the landing were ground smooth.",
    "color": "#1a73e8"
  },
  {
    "name": "Harish Ali",
    "place": "Kasturi Nagar",
    "rating": 5,
    "date": "2026-07-26",
    "quote": "Balcony ke kone ka khamba dono side ke rail ke saath seedha hai.",
    "color": "#d93025"
  },
  {
    "name": "Kavya Pai",
    "place": "Ramamurthy Nagar",
    "rating": 5,
    "date": "2026-07-24",
    "quote": "ಗೇಟ್ ಲಾಚ್ ಮೊದಲ ಸಲಕ್ಕೆ ಬೀಳುತ್ತೆ.",
    "color": "#f9ab00"
  },
  {
    "name": "Manoj Agarwal",
    "place": "Cooke Town",
    "rating": 4,
    "date": "2026-07-22",
    "quote": "The name board plate does not stand off the wall.",
    "color": "#188038"
  },
  {
    "name": "Deepa Kamat",
    "place": "Cox Town",
    "rating": 5,
    "date": "2026-07-20",
    "quote": "Landing ke pipe joint smooth kar diye.",
    "color": "#9334e6"
  },
  {
    "name": "Sanjay Kunder",
    "place": "Benson Town",
    "rating": 5,
    "date": "2026-07-18",
    "quote": "ಬಾಲ್ಕನಿ ಮೂಲೆಯ ಕಂಬ ಎರಡೂ ಬದಿಯ ರೇಲ್ ಜೊತೆ ನೇರವಾಗಿದೆ.",
    "color": "#e37400"
  },
  {
    "name": "Rekha Nair",
    "place": "Sadashivanagar",
    "rating": 4,
    "date": "2026-07-16",
    "quote": "The gate latch closes on the first try.",
    "color": "#007b83"
  },
  {
    "name": "Vinod Khan",
    "place": "Vasanth Nagar",
    "rating": 5,
    "date": "2026-07-14",
    "quote": "Name board deewar se alag khada nahi hai.",
    "color": "#a142f4"
  },
  {
    "name": "Shilpa Sharma",
    "place": "Richmond Town",
    "rating": 5,
    "date": "2026-07-12",
    "quote": "ಲ್ಯಾಂಡಿಂಗ್ ಪೈಪ್ ಜಾಯಿಂಟ್ ನುಣುಪು ಮಾಡಿದ್ದಾರೆ.",
    "color": "#c5221f"
  },
  {
    "name": "Prakash Pillai",
    "place": "Wilson Garden",
    "rating": 4,
    "date": "2026-07-10",
    "quote": "The corner post on the balcony lines up with both rails.",
    "color": "#1967d2"
  },
  {
    "name": "Farhan Fernandes",
    "place": "Shanthinagar",
    "rating": 3,
    "date": "2026-07-08",
    "quote": "Gate ka latch pehli baar mein band ho jata hai.",
    "color": "#1a73e8"
  },
  {
    "name": "Neha Deshpande",
    "place": "Ejipura",
    "rating": 5,
    "date": "2026-07-06",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಗೋಡೆಯಿಂದ ಬೇರೆಯಾಗಿ ನಿಲ್ಲುವುದಿಲ್ಲ.",
    "color": "#d93025"
  },
  {
    "name": "Imran Setty",
    "place": "Adugodi",
    "rating": 4,
    "date": "2026-07-04",
    "quote": "The wood top on the glass handrail feels solid to hold.",
    "color": "#f9ab00"
  },
  {
    "name": "Sowmya Rao",
    "place": "Hanumanthanagar",
    "rating": 5,
    "date": "2026-07-02",
    "quote": "Balcony ka glass strong hai. Haath rakhne pe hilta nahi.",
    "color": "#188038"
  },
  {
    "name": "Karthik Naik",
    "place": "Srinagar",
    "rating": 5,
    "date": "2026-06-30",
    "quote": "ಮೇನ್ ಗೇಟ್ ಲಾಕ್ ಸರಿಯಾಗಿ ಬೀಳುತ್ತೆ, ಅರ್ಧ ತೆರೆದು ಬಿಡುವುದಿಲ್ಲ.",
    "color": "#9334e6"
  },
  {
    "name": "Bhavana Gowda",
    "place": "Kathriguppe",
    "rating": 4,
    "date": "2026-06-28",
    "quote": "Name board letters are even and the plate sits flat on the wall.",
    "color": "#e37400"
  },
  {
    "name": "Joseph Hegde",
    "place": "ISRO Layout",
    "rating": 5,
    "date": "2026-06-26",
    "quote": "Glass ke upar jo wood top hai, haath mein solid lagta hai.",
    "color": "#007b83"
  },
  {
    "name": "Anitha Bhat",
    "place": "Vasanthapura",
    "rating": 5,
    "date": "2026-06-24",
    "quote": "ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಗಟ್ಟಿಯಾಗಿದೆ. ಕೈ ಇಟ್ಟರೆ ಅಲ್ಲಾಡುವುದಿಲ್ಲ.",
    "color": "#a142f4"
  },
  {
    "name": "Rahul Das",
    "place": "Chikkalasandra",
    "rating": 4,
    "date": "2026-06-22",
    "quote": "The main gate closes flush and the latch sits properly.",
    "color": "#c5221f"
  },
  {
    "name": "Fathima Banerjee",
    "place": "Attiguppe",
    "rating": 5,
    "date": "2026-06-20",
    "quote": "Name board ke akshar same line mein hain. Deewar pe chipka hua hai.",
    "color": "#1967d2"
  },
  {
    "name": "Shruti Hussain",
    "place": "Chandra Layout",
    "rating": 3,
    "date": "2026-06-18",
    "quote": "ಗ್ಲಾಸ್ ಮೇಲಿನ ಮರದ ಹಿಡಿ ಕೈಗೆ ಗಟ್ಟಿಯಾಗಿ ಕಾಣುತ್ತೆ.",
    "color": "#1a73e8"
  },
  {
    "name": "Abhishek Acharya",
    "place": "Nayandahalli",
    "rating": 4,
    "date": "2026-06-16",
    "quote": "Balcony glass is steady. It does not shake when you hold the rail.",
    "color": "#d93025"
  },
  {
    "name": "Preethi Thomas",
    "place": "Deepanjali Nagar",
    "rating": 5,
    "date": "2026-06-14",
    "quote": "Main gate ka lock theek baithta hai aur patta seedha band hota hai.",
    "color": "#f9ab00"
  },
  {
    "name": "Mohammed Bhandary",
    "place": "Magadi Road",
    "rating": 5,
    "date": "2026-06-12",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಅಕ್ಷರಗಳು ಸಮನಾಗಿವೆ. ಗೋಡೆಗೆ ಚಪ್ಪಟೆಯಾಗಿ ಕೂತಿದೆ.",
    "color": "#188038"
  },
  {
    "name": "Sneha Shetty",
    "place": "Gandhinagar",
    "rating": 4,
    "date": "2026-06-10",
    "quote": "The stair railing was fitted cleanly and the glass line looks straight.",
    "color": "#9334e6"
  },
  {
    "name": "Vikram Kulkarni",
    "place": "Seshadripuram",
    "rating": 5,
    "date": "2026-06-08",
    "quote": "Balcony se bahar ka view saaf hai aur rail pakadne mein mazboot hai.",
    "color": "#e37400"
  },
  {
    "name": "Padma D'Souza",
    "place": "Vyalikaval",
    "rating": 5,
    "date": "2026-06-06",
    "quote": "ಗೇಟ್ ವೆಲ್ಡಿಂಗ್ ಸ್ವಚ್ಛವಾಗಿದೆ.",
    "color": "#007b83"
  },
  {
    "name": "Arjun Verma",
    "place": "High Grounds",
    "rating": 4,
    "date": "2026-06-04",
    "quote": "The name board was fixed without marks on the paint.",
    "color": "#a142f4"
  },
  {
    "name": "Keerthi Naidu",
    "place": "Halasuru",
    "rating": 5,
    "date": "2026-06-02",
    "quote": "Seedhi ka railing saaf fit hua hai. Glass seedha dikhta hai.",
    "color": "#c5221f"
  },
  {
    "name": "Sunil Lobo",
    "place": "Jogupalya",
    "rating": 5,
    "date": "2026-05-31",
    "quote": "ಬಾಲ್ಕನಿಯಿಂದ ಹೊರಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತೆ, ರೇಲ್ ಹಿಡಿದರೆ ಗಟ್ಟಿಯಾಗಿದೆ.",
    "color": "#1967d2"
  },
  {
    "name": "Ayesha Kamath",
    "place": "Murugeshpalya",
    "rating": 3,
    "date": "2026-05-29",
    "quote": "Welding on the gate frame is neat and the leaf does not drag.",
    "color": "#1a73e8"
  },
  {
    "name": "Raghav Gupta",
    "place": "HAL",
    "rating": 5,
    "date": "2026-05-27",
    "quote": "Name board lagate waqt paint ko nuksan nahi hua.",
    "color": "#d93025"
  },
  {
    "name": "Chitra Hegde",
    "place": "Mahadevapura",
    "rating": 5,
    "date": "2026-05-25",
    "quote": "ಮೆಟ್ಟಿಲಿನ ರೇಲಿಂಗ್ ಚೆನ್ನಾಗಿ ಫಿಟ್ ಆಗಿದೆ. ಗ್ಲಾಸ್ ನೇರವಾಗಿ ಕಾಣುತ್ತೆ.",
    "color": "#f9ab00"
  },
  {
    "name": "Nithin Salian",
    "place": "Kadugodi",
    "rating": 4,
    "date": "2026-05-23",
    "quote": "The balcony front gives a clear view and the steel posts feel firm.",
    "color": "#188038"
  },
  {
    "name": "Lavanya Iyer",
    "place": "Kundalahalli",
    "rating": 5,
    "date": "2026-05-21",
    "quote": "Gate ki welding saaf hai, koi extra dhaaga nahi dikhta.",
    "color": "#9334e6"
  },
  {
    "name": "Syed Jain",
    "place": "Brookefield",
    "rating": 5,
    "date": "2026-05-19",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಹಾಕುವಾಗ ಗೋಡೆಯ ಬಣ್ಣಕ್ಕೆ ಕೆಡು ಆಗಿಲ್ಲ.",
    "color": "#e37400"
  },
  {
    "name": "Meghana Murthy",
    "place": "Kasavanahalli",
    "rating": 4,
    "date": "2026-05-17",
    "quote": "They measured our stair before cutting the stainless pipe.",
    "color": "#007b83"
  },
  {
    "name": "Dinesh Menon",
    "place": "HSR Layout Sector 2",
    "rating": 5,
    "date": "2026-05-15",
    "quote": "Balcony glass frame ko scratch kiye bina set hua.",
    "color": "#a142f4"
  },
  {
    "name": "Leela Krishnan",
    "place": "Koramangala 4th Block",
    "rating": 5,
    "date": "2026-05-13",
    "quote": "ಗೇಟ್ ನೆಲಕ್ಕೆ ಉಜ್ಜುವುದಿಲ್ಲ.",
    "color": "#c5221f"
  },
  {
    "name": "Varun Joshi",
    "place": "Jayanagar 4th Block",
    "rating": 4,
    "date": "2026-05-11",
    "quote": "Letters on the name board are the size we asked for.",
    "color": "#1967d2"
  },
  {
    "name": "Asha Urs",
    "place": "JP Nagar 7th Phase",
    "rating": 3,
    "date": "2026-05-09",
    "quote": "Kaam se pehle unhone seedhi nap li thi.",
    "color": "#1a73e8"
  },
  {
    "name": "Ravi Pereira",
    "place": "Banashankari 3rd Stage",
    "rating": 5,
    "date": "2026-05-07",
    "quote": "ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಫ್ರೇಮ್‌ಗೆ ಗೀರು ಬೀಳದಂತೆ ಹಾಕಿದ್ದಾರೆ.",
    "color": "#d93025"
  },
  {
    "name": "Meera Poojary",
    "place": "BTM 2nd Stage",
    "rating": 4,
    "date": "2026-05-05",
    "quote": "The gate looks straight and it shuts without a hard push.",
    "color": "#f9ab00"
  },
  {
    "name": "Kiran Reddy",
    "place": "Rajajinagar 1st Block",
    "rating": 5,
    "date": "2026-05-03",
    "quote": "Akshar usi size ke hain jo humne manga tha.",
    "color": "#188038"
  },
  {
    "name": "Divya Patil",
    "place": "Malleswaram 8th Cross",
    "rating": 5,
    "date": "2026-05-01",
    "quote": "ಕೆಲಸಕ್ಕೆ ಮುಂಚೆ ಮೆಟ್ಟಿಲನ್ನು ಅಳತೆ ಮಾಡಿದರು.",
    "color": "#9334e6"
  },
  {
    "name": "Suresh Pinto",
    "place": "Yelahanka New Town",
    "rating": 4,
    "date": "2026-04-29",
    "quote": "Glass on the balcony was set without scratching the window frame.",
    "color": "#e37400"
  },
  {
    "name": "Pooja Singh",
    "place": "Kogilu",
    "rating": 5,
    "date": "2026-04-27",
    "quote": "Gate zameen pe ghishta nahi hai.",
    "color": "#007b83"
  },
  {
    "name": "Arun Chowdhury",
    "place": "Hebbal Kempapura",
    "rating": 5,
    "date": "2026-04-25",
    "quote": "ಅಕ್ಷರಗಳ ಗಾತ್ರ ನಾವು ಕೇಳಿದಷ್ಟೇ ಇದೆ.",
    "color": "#a142f4"
  },
  {
    "name": "Lakshmi Ali",
    "place": "Nagarbhavi 2nd Stage",
    "rating": 4,
    "date": "2026-04-23",
    "quote": "The handrail height feels right on both the flight and the landing.",
    "color": "#c5221f"
  },
  {
    "name": "Naveen Pai",
    "place": "Kengeri Satellite Town",
    "rating": 5,
    "date": "2026-04-21",
    "quote": "Balcony ka rail slab pe wahi jagah laga hai jahan humne kaha tha.",
    "color": "#1967d2"
  },
  {
    "name": "Anita Agarwal",
    "place": "Ullal",
    "rating": 3,
    "date": "2026-04-19",
    "quote": "ಮೇನ್ ಗೇಟ್ ನೇರವಾಗಿದೆ, ಸ್ವಲ್ಪ ತಳ್ಳಿದರೆ ಸಾಕು.",
    "color": "#1a73e8"
  },
  {
    "name": "Harish Kamat",
    "place": "Mysore Road",
    "rating": 4,
    "date": "2026-04-17",
    "quote": "The name board sits straight above the entrance.",
    "color": "#d93025"
  },
  {
    "name": "Kavya Kunder",
    "place": "Bapuji Nagar",
    "rating": 5,
    "date": "2026-04-15",
    "quote": "Handrail ki unchai seedhi aur landing dono pe theek hai.",
    "color": "#f9ab00"
  },
  {
    "name": "Manoj Nair",
    "place": "Chamarajpet 2nd Cross",
    "rating": 5,
    "date": "2026-04-13",
    "quote": "ಬಾಲ್ಕನಿ ರೇಲ್ ನಾವು ಹೇಳಿದ ಜಾಗದಲ್ಲೇ ಸ್ಲ್ಯಾಬ್‌ಗೆ ಕೂತಿದೆ.",
    "color": "#188038"
  },
  {
    "name": "Deepa Khan",
    "place": "Austin Town",
    "rating": 4,
    "date": "2026-04-11",
    "quote": "They finished the main gate after the compound wall was ready.",
    "color": "#9334e6"
  },
  {
    "name": "Sanjay Sharma",
    "place": "Neelasandra",
    "rating": 5,
    "date": "2026-04-09",
    "quote": "Name board darwaze ke upar seedha laga hai.",
    "color": "#e37400"
  },
  {
    "name": "Rekha Pillai",
    "place": "Langford Town",
    "rating": 5,
    "date": "2026-04-07",
    "quote": "ಹ್ಯಾಂಡ್‌ರೇಲ್ ಎತ್ತರ ಮೆಟ್ಟಿಲಿಗೂ ಲ್ಯಾಂಡಿಂಗ್‌ಗೂ ಸರಿಯಾಗಿದೆ.",
    "color": "#007b83"
  },
  {
    "name": "Vinod Fernandes",
    "place": "Shanti Nagar",
    "rating": 4,
    "date": "2026-04-05",
    "quote": "The balcony rail was fixed to the slab the way we asked.",
    "color": "#a142f4"
  },
  {
    "name": "Shilpa Deshpande",
    "place": "Sudhama Nagar",
    "rating": 5,
    "date": "2026-04-03",
    "quote": "Main gate seedha hai aur halka sa dhakka kaafi hai.",
    "color": "#c5221f"
  },
  {
    "name": "Prakash Setty",
    "place": "Mavalli",
    "rating": 5,
    "date": "2026-04-01",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಬಾಗಿಲ ಮೇಲೆ ನೇರವಾಗಿ ಕೂತಿದೆ.",
    "color": "#1967d2"
  },
  {
    "name": "Farhan Rao",
    "place": "Lalbagh",
    "rating": 3,
    "date": "2026-03-30",
    "quote": "Clamps on the glass stair are tight and the panels sit even.",
    "color": "#1a73e8"
  },
  {
    "name": "Neha Naik",
    "place": "Minerva Circle",
    "rating": 5,
    "date": "2026-03-28",
    "quote": "Poori balcony ka glass ek line mein hai.",
    "color": "#d93025"
  },
  {
    "name": "Imran Gowda",
    "place": "Chamrajpet",
    "rating": 5,
    "date": "2026-03-26",
    "quote": "ಗೇಟ್ ಬಣ್ಣ ಮನೆಯ ಮುಂಭಾಗಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗಿದೆ.",
    "color": "#f9ab00"
  },
  {
    "name": "Sowmya Hegde",
    "place": "Kalasipalya",
    "rating": 4,
    "date": "2026-03-24",
    "quote": "They cleaned the wall after fixing the name board.",
    "color": "#188038"
  },
  {
    "name": "Karthik Bhat",
    "place": "Avenue Road",
    "rating": 5,
    "date": "2026-03-22",
    "quote": "Seedhi ke glass panels barabar hain aur clamp tight hain.",
    "color": "#9334e6"
  },
  {
    "name": "Bhavana Das",
    "place": "Majestic",
    "rating": 5,
    "date": "2026-03-20",
    "quote": "ಇಡೀ ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಒಂದೇ ಲೈನ್‌ನಲ್ಲಿದೆ.",
    "color": "#e37400"
  },
  {
    "name": "Joseph Banerjee",
    "place": "Okilipuram",
    "rating": 4,
    "date": "2026-03-18",
    "quote": "The steel gate colour matches the rest of the front.",
    "color": "#007b83"
  },
  {
    "name": "Anitha Hussain",
    "place": "Srirampura",
    "rating": 5,
    "date": "2026-03-16",
    "quote": "Board lagane ke baad unhone deewar saaf kar di.",
    "color": "#a142f4"
  },
  {
    "name": "Rahul Acharya",
    "place": "Gokula",
    "rating": 5,
    "date": "2026-03-14",
    "quote": "ಮೆಟ್ಟಿಲಿನ ಗ್ಲಾಸ್ ಪ್ಯಾನೆಲ್ ಸಮವಾಗಿದೆ, ಕ್ಲಾಂಪ್ ಬಿಗಿಯಾಗಿದೆ.",
    "color": "#c5221f"
  },
  {
    "name": "Fathima Thomas",
    "place": "MSR Nagar",
    "rating": 4,
    "date": "2026-03-12",
    "quote": "From the balcony the glass line looks level across the whole front.",
    "color": "#1967d2"
  },
  {
    "name": "Shruti Bhandary",
    "place": "Dollars Colony",
    "rating": 3,
    "date": "2026-03-10",
    "quote": "Gate ka rang ghar ke front ke saath milta hai.",
    "color": "#1a73e8"
  },
  {
    "name": "Abhishek Shetty",
    "place": "RMV Extension",
    "rating": 5,
    "date": "2026-03-08",
    "quote": "ಬೋರ್ಡ್ ಹಾಕಿದ ಮೇಲೆ ಗೋಡೆ ಸ್ವಚ್ಛ ಮಾಡಿದರು.",
    "color": "#d93025"
  },
  {
    "name": "Preethi Kulkarni",
    "place": "Sanjaynagar",
    "rating": 4,
    "date": "2026-03-06",
    "quote": "The bend in the rail follows the turn of our staircase.",
    "color": "#f9ab00"
  },
  {
    "name": "Mohammed D'Souza",
    "place": "Coconut Avenue",
    "rating": 5,
    "date": "2026-03-04",
    "quote": "Balcony ke kone ka khamba dono side ke rail ke saath seedha hai.",
    "color": "#188038"
  },
  {
    "name": "Sneha Verma",
    "place": "RT Nagar 2nd Block",
    "rating": 5,
    "date": "2026-03-02",
    "quote": "ಗೇಟ್ ಲಾಚ್ ಮೊದಲ ಸಲಕ್ಕೆ ಬೀಳುತ್ತೆ.",
    "color": "#9334e6"
  },
  {
    "name": "Vikram Naidu",
    "place": "Arabic College",
    "rating": 4,
    "date": "2026-02-28",
    "quote": "The name board plate does not stand off the wall.",
    "color": "#e37400"
  },
  {
    "name": "Padma Lobo",
    "place": "Kavalbyrasandra",
    "rating": 5,
    "date": "2026-02-26",
    "quote": "Mod wali railing hamari seedhi ke hisaab se ghumi hui hai.",
    "color": "#007b83"
  },
  {
    "name": "Arjun Kamath",
    "place": "Devara Jeevanahalli",
    "rating": 5,
    "date": "2026-02-24",
    "quote": "ಬಾಲ್ಕನಿ ಮೂಲೆಯ ಕಂಬ ಎರಡೂ ಬದಿಯ ರೇಲ್ ಜೊತೆ ನೇರವಾಗಿದೆ.",
    "color": "#a142f4"
  },
  {
    "name": "Keerthi Gupta",
    "place": "Lingarajapuram",
    "rating": 4,
    "date": "2026-02-22",
    "quote": "The gate latch closes on the first try.",
    "color": "#c5221f"
  },
  {
    "name": "Sunil Hegde",
    "place": "HRBR Layout",
    "rating": 5,
    "date": "2026-02-20",
    "quote": "Name board deewar se alag khada nahi hai.",
    "color": "#1967d2"
  },
  {
    "name": "Ayesha Salian",
    "place": "HBR Layout",
    "rating": 3,
    "date": "2026-02-18",
    "quote": "ತಿರುವಿನ ರೇಲಿಂಗ್ ನಮ್ಮ ಮೆಟ್ಟಿಲಿಗೆ ತಕ್ಕಂತೆ ಬಾಗಿದೆ.",
    "color": "#1a73e8"
  },
  {
    "name": "Raghav Iyer",
    "place": "Kalyan Nagar 1st Block",
    "rating": 4,
    "date": "2026-02-16",
    "quote": "The corner post on the balcony lines up with both rails.",
    "color": "#d93025"
  },
  {
    "name": "Chitra Jain",
    "place": "Hennur Bagalur Road",
    "rating": 5,
    "date": "2026-02-14",
    "quote": "Gate ka latch pehli baar mein band ho jata hai.",
    "color": "#f9ab00"
  },
  {
    "name": "Nithin Murthy",
    "place": "Horamavu Agara",
    "rating": 5,
    "date": "2026-02-12",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಗೋಡೆಯಿಂದ ಬೇರೆಯಾಗಿ ನಿಲ್ಲುವುದಿಲ್ಲ.",
    "color": "#188038"
  },
  {
    "name": "Lavanya Menon",
    "place": "TC Palaya",
    "rating": 4,
    "date": "2026-02-10",
    "quote": "Pipe joints on the landing were ground smooth.",
    "color": "#9334e6"
  },
  {
    "name": "Syed Krishnan",
    "place": "Aavalahalli",
    "rating": 5,
    "date": "2026-02-08",
    "quote": "Balcony ka glass strong hai. Haath rakhne pe hilta nahi.",
    "color": "#e37400"
  },
  {
    "name": "Meghana Joshi",
    "place": "Gunjur",
    "rating": 5,
    "date": "2026-02-06",
    "quote": "ಮೇನ್ ಗೇಟ್ ಲಾಕ್ ಸರಿಯಾಗಿ ಬೀಳುತ್ತೆ, ಅರ್ಧ ತೆರೆದು ಬಿಡುವುದಿಲ್ಲ.",
    "color": "#007b83"
  },
  {
    "name": "Dinesh Urs",
    "place": "Panathur",
    "rating": 4,
    "date": "2026-02-04",
    "quote": "Name board letters are even and the plate sits flat on the wall.",
    "color": "#a142f4"
  },
  {
    "name": "Leela Pereira",
    "place": "Iblur",
    "rating": 5,
    "date": "2026-02-02",
    "quote": "Landing ke pipe joint smooth kar diye.",
    "color": "#c5221f"
  },
  {
    "name": "Varun Poojary",
    "place": "Agara",
    "rating": 5,
    "date": "2026-01-31",
    "quote": "ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಗಟ್ಟಿಯಾಗಿದೆ. ಕೈ ಇಟ್ಟರೆ ಅಲ್ಲಾಡುವುದಿಲ್ಲ.",
    "color": "#1967d2"
  },
  {
    "name": "Asha Reddy",
    "place": "HSR 7th Sector",
    "rating": 3,
    "date": "2026-01-29",
    "quote": "The main gate closes flush and the latch sits properly.",
    "color": "#1a73e8"
  },
  {
    "name": "Ravi Patil",
    "place": "Hongasandra",
    "rating": 5,
    "date": "2026-01-27",
    "quote": "Name board ke akshar same line mein hain. Deewar pe chipka hua hai.",
    "color": "#d93025"
  },
  {
    "name": "Meera Pinto",
    "place": "Electronic City Phase 1",
    "rating": 5,
    "date": "2026-01-25",
    "quote": "ಲ್ಯಾಂಡಿಂಗ್ ಪೈಪ್ ಜಾಯಿಂಟ್ ನುಣುಪು ಮಾಡಿದ್ದಾರೆ.",
    "color": "#f9ab00"
  },
  {
    "name": "Kiran Singh",
    "place": "Konappana Agrahara",
    "rating": 4,
    "date": "2026-01-23",
    "quote": "Balcony glass is steady. It does not shake when you hold the rail.",
    "color": "#188038"
  },
  {
    "name": "Divya Chowdhury",
    "place": "Bilekahalli",
    "rating": 5,
    "date": "2026-01-21",
    "quote": "Main gate ka lock theek baithta hai aur patta seedha band hota hai.",
    "color": "#9334e6"
  },
  {
    "name": "Suresh Ali",
    "place": "JP Nagar 1st Phase",
    "rating": 5,
    "date": "2026-01-19",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಅಕ್ಷರಗಳು ಸಮನಾಗಿವೆ. ಗೋಡೆಗೆ ಚಪ್ಪಟೆಯಾಗಿ ಕೂತಿದೆ.",
    "color": "#e37400"
  },
  {
    "name": "Pooja Pai",
    "place": "Jayanagar 9th Block",
    "rating": 4,
    "date": "2026-01-17",
    "quote": "The wood top on the glass handrail feels solid to hold.",
    "color": "#007b83"
  },
  {
    "name": "Arun Agarwal",
    "place": "Banashankari 2nd Stage",
    "rating": 5,
    "date": "2026-01-15",
    "quote": "Balcony se bahar ka view saaf hai aur rail pakadne mein mazboot hai.",
    "color": "#a142f4"
  },
  {
    "name": "Lakshmi Kamat",
    "place": "Girinagar 2nd Stage",
    "rating": 5,
    "date": "2026-01-13",
    "quote": "ಗೇಟ್ ವೆಲ್ಡಿಂಗ್ ಸ್ವಚ್ಛವಾಗಿದೆ.",
    "color": "#c5221f"
  },
  {
    "name": "Naveen Kunder",
    "place": "Hosakerehalli",
    "rating": 4,
    "date": "2026-01-11",
    "quote": "The name board was fixed without marks on the paint.",
    "color": "#1967d2"
  },
  {
    "name": "Anita Nair",
    "place": "Ittamadu",
    "rating": 3,
    "date": "2026-01-09",
    "quote": "Glass ke upar jo wood top hai, haath mein solid lagta hai.",
    "color": "#1a73e8"
  },
  {
    "name": "Harish Khan",
    "place": "Subramanyapura",
    "rating": 5,
    "date": "2026-01-07",
    "quote": "ಬಾಲ್ಕನಿಯಿಂದ ಹೊರಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತೆ, ರೇಲ್ ಹಿಡಿದರೆ ಗಟ್ಟಿಯಾಗಿದೆ.",
    "color": "#d93025"
  },
  {
    "name": "Kavya Sharma",
    "place": "Vasanthpura",
    "rating": 4,
    "date": "2026-01-05",
    "quote": "Welding on the gate frame is neat and the leaf does not drag.",
    "color": "#f9ab00"
  },
  {
    "name": "Manoj Pillai",
    "place": "Ideal Homes",
    "rating": 5,
    "date": "2026-01-03",
    "quote": "Name board lagate waqt paint ko nuksan nahi hua.",
    "color": "#188038"
  },
  {
    "name": "Deepa Fernandes",
    "place": "RPC Layout",
    "rating": 5,
    "date": "2026-01-01",
    "quote": "ಗ್ಲಾಸ್ ಮೇಲಿನ ಮರದ ಹಿಡಿ ಕೈಗೆ ಗಟ್ಟಿಯಾಗಿ ಕಾಣುತ್ತೆ.",
    "color": "#9334e6"
  },
  {
    "name": "Sanjay Deshpande",
    "place": "Manjunathnagar",
    "rating": 4,
    "date": "2025-12-30",
    "quote": "The balcony front gives a clear view and the steel posts feel firm.",
    "color": "#e37400"
  },
  {
    "name": "Rekha Setty",
    "place": "Govindarajanagar",
    "rating": 5,
    "date": "2025-12-28",
    "quote": "Gate ki welding saaf hai, koi extra dhaaga nahi dikhta.",
    "color": "#007b83"
  },
  {
    "name": "Vinod Rao",
    "place": "Moodalapalya",
    "rating": 5,
    "date": "2025-12-26",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಹಾಕುವಾಗ ಗೋಡೆಯ ಬಣ್ಣಕ್ಕೆ ಕೆಡು ಆಗಿಲ್ಲ.",
    "color": "#a142f4"
  },
  {
    "name": "Shilpa Naik",
    "place": "Peenya 2nd Stage",
    "rating": 4,
    "date": "2025-12-24",
    "quote": "The stair railing was fitted cleanly and the glass line looks straight.",
    "color": "#c5221f"
  },
  {
    "name": "Prakash Gowda",
    "place": "Gokul Extension",
    "rating": 5,
    "date": "2025-12-22",
    "quote": "Balcony glass frame ko scratch kiye bina set hua.",
    "color": "#1967d2"
  },
  {
    "name": "Farhan Hegde",
    "place": "Jayanagar",
    "rating": 3,
    "date": "2025-12-20",
    "quote": "ಗೇಟ್ ನೆಲಕ್ಕೆ ಉಜ್ಜುವುದಿಲ್ಲ.",
    "color": "#1a73e8"
  },
  {
    "name": "Neha Bhat",
    "place": "JP Nagar",
    "rating": 4,
    "date": "2025-12-18",
    "quote": "Letters on the name board are the size we asked for.",
    "color": "#d93025"
  },
  {
    "name": "Imran Das",
    "place": "Banashankari",
    "rating": 5,
    "date": "2025-12-16",
    "quote": "Seedhi ka railing saaf fit hua hai. Glass seedha dikhta hai.",
    "color": "#f9ab00"
  },
  {
    "name": "Sowmya Banerjee",
    "place": "Basavanagudi",
    "rating": 5,
    "date": "2025-12-14",
    "quote": "ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಫ್ರೇಮ್‌ಗೆ ಗೀರು ಬೀಳದಂತೆ ಹಾಕಿದ್ದಾರೆ.",
    "color": "#188038"
  },
  {
    "name": "Karthik Hussain",
    "place": "Malleswaram",
    "rating": 4,
    "date": "2025-12-12",
    "quote": "The gate looks straight and it shuts without a hard push.",
    "color": "#9334e6"
  },
  {
    "name": "Bhavana Acharya",
    "place": "Rajajinagar",
    "rating": 5,
    "date": "2025-12-10",
    "quote": "Akshar usi size ke hain jo humne manga tha.",
    "color": "#e37400"
  },
  {
    "name": "Joseph Thomas",
    "place": "Indiranagar",
    "rating": 5,
    "date": "2025-12-08",
    "quote": "ಮೆಟ್ಟಿಲಿನ ರೇಲಿಂಗ್ ಚೆನ್ನಾಗಿ ಫಿಟ್ ಆಗಿದೆ. ಗ್ಲಾಸ್ ನೇರವಾಗಿ ಕಾಣುತ್ತೆ.",
    "color": "#007b83"
  },
  {
    "name": "Anitha Bhandary",
    "place": "Koramangala",
    "rating": 4,
    "date": "2025-12-06",
    "quote": "Glass on the balcony was set without scratching the window frame.",
    "color": "#a142f4"
  },
  {
    "name": "Rahul Shetty",
    "place": "HSR Layout",
    "rating": 5,
    "date": "2025-12-04",
    "quote": "Gate zameen pe ghishta nahi hai.",
    "color": "#c5221f"
  },
  {
    "name": "Fathima Kulkarni",
    "place": "BTM Layout",
    "rating": 5,
    "date": "2025-12-02",
    "quote": "ಅಕ್ಷರಗಳ ಗಾತ್ರ ನಾವು ಕೇಳಿದಷ್ಟೇ ಇದೆ.",
    "color": "#1967d2"
  },
  {
    "name": "Shruti D'Souza",
    "place": "Whitefield",
    "rating": 3,
    "date": "2025-11-30",
    "quote": "They measured our stair before cutting the stainless pipe.",
    "color": "#1a73e8"
  },
  {
    "name": "Abhishek Verma",
    "place": "Marathahalli",
    "rating": 5,
    "date": "2025-11-28",
    "quote": "Balcony ka rail slab pe wahi jagah laga hai jahan humne kaha tha.",
    "color": "#d93025"
  },
  {
    "name": "Preethi Naidu",
    "place": "Electronic City",
    "rating": 5,
    "date": "2025-11-26",
    "quote": "ಮೇನ್ ಗೇಟ್ ನೇರವಾಗಿದೆ, ಸ್ವಲ್ಪ ತಳ್ಳಿದರೆ ಸಾಕು.",
    "color": "#f9ab00"
  },
  {
    "name": "Mohammed Lobo",
    "place": "Hebbal",
    "rating": 4,
    "date": "2025-11-24",
    "quote": "The name board sits straight above the entrance.",
    "color": "#188038"
  },
  {
    "name": "Sneha Kamath",
    "place": "Yelahanka",
    "rating": 5,
    "date": "2025-11-22",
    "quote": "Kaam se pehle unhone seedhi nap li thi.",
    "color": "#9334e6"
  },
  {
    "name": "Vikram Gupta",
    "place": "Yeshwanthpur",
    "rating": 5,
    "date": "2025-11-20",
    "quote": "ಬಾಲ್ಕನಿ ರೇಲ್ ನಾವು ಹೇಳಿದ ಜಾಗದಲ್ಲೇ ಸ್ಲ್ಯಾಬ್‌ಗೆ ಕೂತಿದೆ.",
    "color": "#e37400"
  },
  {
    "name": "Padma Hegde",
    "place": "Nagarbhavi",
    "rating": 4,
    "date": "2025-11-18",
    "quote": "They finished the main gate after the compound wall was ready.",
    "color": "#007b83"
  },
  {
    "name": "Arjun Salian",
    "place": "Bannerghatta Road",
    "rating": 5,
    "date": "2025-11-16",
    "quote": "Name board darwaze ke upar seedha laga hai.",
    "color": "#a142f4"
  },
  {
    "name": "Keerthi Iyer",
    "place": "Kalasipalyam",
    "rating": 5,
    "date": "2025-11-14",
    "quote": "ಕೆಲಸಕ್ಕೆ ಮುಂಚೆ ಮೆಟ್ಟಿಲನ್ನು ಅಳತೆ ಮಾಡಿದರು.",
    "color": "#c5221f"
  },
  {
    "name": "Sunil Jain",
    "place": "Chickpet",
    "rating": 4,
    "date": "2025-11-12",
    "quote": "The balcony rail was fixed to the slab the way we asked.",
    "color": "#1967d2"
  },
  {
    "name": "Ayesha Murthy",
    "place": "Cottonpet",
    "rating": 3,
    "date": "2025-11-10",
    "quote": "Main gate seedha hai aur halka sa dhakka kaafi hai.",
    "color": "#1a73e8"
  },
  {
    "name": "Raghav Menon",
    "place": "Chamarajpet",
    "rating": 5,
    "date": "2025-11-08",
    "quote": "ನೇಮ್ ಬೋರ್ಡ್ ಬಾಗಿಲ ಮೇಲೆ ನೇರವಾಗಿ ಕೂತಿದೆ.",
    "color": "#d93025"
  },
  {
    "name": "Chitra Krishnan",
    "place": "Shivajinagar",
    "rating": 4,
    "date": "2025-11-06",
    "quote": "The handrail height feels right on both the flight and the landing.",
    "color": "#f9ab00"
  },
  {
    "name": "Nithin Joshi",
    "place": "Frazer Town",
    "rating": 5,
    "date": "2025-11-04",
    "quote": "Poori balcony ka glass ek line mein hai.",
    "color": "#188038"
  },
  {
    "name": "Lavanya Urs",
    "place": "Ulsoor",
    "rating": 5,
    "date": "2025-11-02",
    "quote": "ಗೇಟ್ ಬಣ್ಣ ಮನೆಯ ಮುಂಭಾಗಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗಿದೆ.",
    "color": "#9334e6"
  },
  {
    "name": "Syed Pereira",
    "place": "Vijayanagar",
    "rating": 4,
    "date": "2025-10-31",
    "quote": "They cleaned the wall after fixing the name board.",
    "color": "#e37400"
  },
  {
    "name": "Meghana Poojary",
    "place": "Kengeri",
    "rating": 5,
    "date": "2025-10-29",
    "quote": "Handrail ki unchai seedhi aur landing dono pe theek hai.",
    "color": "#007b83"
  },
  {
    "name": "Dinesh Reddy",
    "place": "RR Nagar",
    "rating": 5,
    "date": "2025-10-27",
    "quote": "ಇಡೀ ಬಾಲ್ಕನಿ ಗ್ಲಾಸ್ ಒಂದೇ ಲೈನ್‌ನಲ್ಲಿದೆ.",
    "color": "#a142f4"
  },
  {
    "name": "Leela Patil",
    "place": "Uttarahalli",
    "rating": 4,
    "date": "2025-10-25",
    "quote": "The steel gate colour matches the rest of the front.",
    "color": "#c5221f"
  },
  {
    "name": "Varun Pinto",
    "place": "Kumaraswamy Layout",
    "rating": 5,
    "date": "2025-10-23",
    "quote": "Board lagane ke baad unhone deewar saaf kar di.",
    "color": "#1967d2"
  }
];

let reviewIndex = 0;

function visibleReviewCount() {
  if (window.innerWidth < 700) return 1;
  if (window.innerWidth < 993) return 2;
  return 3;
}

function relativeTime(value) {
  const then = new Date(`${value}T12:00:00`);
  const now = new Date();
  const days = Math.round((now - then) / 86400000);
  if (days <= 1) return "a day ago";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "a week ago";
  if (days < 30) return `${Math.round(days / 7)} weeks ago`;
  if (days < 60) return "a month ago";
  if (days < 365) return `${Math.round(days / 30)} months ago`;
  if (days < 730) return "a year ago";
  return `${Math.round(days / 365)} years ago`;
}

const STAR_PATH = "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z";

function ensureHalfStar() {
  if (document.getElementById("g-star-half")) return;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
  gradient.id = "g-star-half";
  const gold = document.createElementNS("http://www.w3.org/2000/svg", "stop");
  gold.setAttribute("offset", "50%");
  gold.setAttribute("stop-color", "#FBBC04");
  const empty = document.createElementNS("http://www.w3.org/2000/svg", "stop");
  empty.setAttribute("offset", "50%");
  empty.setAttribute("stop-color", "#E8EAED");
  gradient.append(gold, empty);
  defs.append(gradient);
  svg.append(defs);
  document.body.append(svg);
}

function starIcons(rating) {
  ensureHalfStar();
  const wrap = document.createElement("span");
  wrap.className = "stars";
  const safe = Math.max(0, Math.min(5, Number(rating) || 0));
  wrap.setAttribute("aria-label", `${safe} out of 5`);
  for (let step = 1; step <= 5; step += 1) {
    const filled = safe - (step - 1);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", STAR_PATH);
    if (filled >= 1) path.setAttribute("fill", "#FBBC04");
    else if (filled >= 0.5) path.setAttribute("fill", "url(#g-star-half)");
    else path.setAttribute("fill", "#E8EAED");
    svg.append(path);
    wrap.append(svg);
  }
  return wrap;
}

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  const empty = document.getElementById("reviews-empty");
  if (!grid) return;

  grid.replaceChildren();
  if (!reviews.length) {
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  const count = Math.min(visibleReviewCount(), reviews.length);
  for (let step = 0; step < count; step += 1) {
    const review = reviews[(reviewIndex + step) % reviews.length];
    const card = document.createElement("article");
    card.className = "review-card";

    const top = document.createElement("div");
    top.className = "review-top";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.style.background = review.color || "#1a73e8";
    avatar.textContent = (review.name || "?").trim().charAt(0).toUpperCase();

    const who = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = review.name || "";
    const place = document.createElement("span");
    place.className = "review-place";
    if (review.date) {
      const time = document.createElement("time");
      time.dateTime = review.date;
      time.textContent = relativeTime(review.date);
      place.append(time);
    }
    who.append(name, place);
    top.append(avatar, who);

    const quote = document.createElement("p");
    quote.className = "quote is-clamped";
    quote.textContent = review.quote || "";

    const more = document.createElement("button");
    more.type = "button";
    more.className = "review-read";
    more.textContent = "Read more";
    more.addEventListener("click", () => {
      const open = quote.classList.toggle("is-clamped");
      more.textContent = open ? "Read more" : "Read less";
    });

    card.append(top, starIcons(review.rating), quote, more);
    grid.append(card);
  }
}

function stepReviews(direction) {
  if (!reviews.length) return;
  reviewIndex = (reviewIndex + direction + reviews.length) % reviews.length;
  renderReviews();
}

document.getElementById("reviews-prev")?.addEventListener("click", () => stepReviews(-1));
document.getElementById("reviews-next")?.addEventListener("click", () => stepReviews(1));
window.addEventListener("resize", renderReviews);

renderReviews();
