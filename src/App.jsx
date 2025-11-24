import "./App.css";
import CurrentWeather from "./components/CurrentWeather";
import Header from "./components/Header";
// import bgImage from "./assets/bg1.jpg"
import bgVedio from "./assets/v1.mp4"
import SearchWeather from "./components/SearchWeather";
import Loading from "./components/Loading";
import Error from "./components/Error";


function App() {
  return (
    
      
    <div className="fixed-background-container">
      {/* 💡 වීඩියෝ මූලද්‍රව්‍යය */}
      <video
        autoPlay
        loop
        muted
        id="background-video"
        className="background-video" // CSS/Tailwind පාලනය සඳහා class එකක් දෙන්න
      >
        <source src={bgVedio} type="video/mp4" />
        {/* ඔබට වෙනත් වර්ගයේ වීඩියෝ ගොනු ද මෙහි දැක්විය හැකිය (වඩා හොඳ බ්‍රවුසර සහාය සඳහා) */}
        Your browser does not support the video tag.
      </video>

      {/* 💡 අන්තර්ගතය සඳහා වන ප්‍රධාන <div> එක. මෙය වීඩියෝවට උඩින් තිබිය යුතුය */}
      <div className="content-overlay">
        <Header />

        <div className="overflow-y-scroll h-screen">
          <CurrentWeather />
          <SearchWeather />
        </div>
      </div>
    </div>

    
  );
}

export default App;

