import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Profile from "./pages/Profile";
import SeatLayout from "./pages/SeatLayout";
import Checkout from "./pages/Checkout";
import { Toaster } from "react-hot-toast";
import { ToastContainer } from "react-toastify";
// import Particles from "./components/Particles";
// import Prism from "./components/Prism";
// import PatternWaves from "./components/PatternWaves";
// import Galaxy from "./components/Galaxy";

function App() {
  const location = useLocation();

  // 🔥 Hide header/footer on these pages
  const hideLayout =
    location.pathname.includes("seat-layout") ||
    location.pathname.includes("checkout");

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontSize: "14px",
          },
        }}
      />
      <ToastContainer/>

      {/* <div className="fixed inset-0 z-0 pointer-events-none">
  <Particles
    particleCount={200}
    particleSpread={10}
    speed={0.1}
    particleColors={["#5227FF", "#FF00AA", "#0066FF"]}
lightMode={false}
opacity={1}
    moveParticlesOnHover={true}
    particleBaseSize={100}
    sizeRandomness={1}
    alphaParticles={true}
    cameraDistance={20}
    disableRotation={false}
    shape="circle"
    glow={0.5}
    twinkle={0.5}
    connections={false}
    clickBurst={true}
    // lightMode={true}
  />
</div> */}

{/* <div className="fixed inset-0 z-0 pointer-events-none">
  <Prism
    animationType="rotate"
    timeScale={0.5}
    height={3.5}
    baseWidth={5.5}
    scale={3.6}
    hueShift={0}
    colorFrequency={1}
    noise={0.5}
    glow={1}
  />
</div> */}

{/* <div className="fixed inset-0 z-0 pointer-events-none">
  <PatternWaves />
</div> */}

{/* <div className="fixed inset-0 z-0 pointer-events-none">
  <Galaxy
    focal={[0.5, 0.5]}
    rotation={[1, 0, 0]}
    starSpeed={0.5}
    density={1}
    hueShift={220}
    disableAnimation={false}
    speed={1}
    mouseInteraction={true}
    glowIntensity={0.3}
    saturation={0.5}
    mouseRepulsion={true}
    repulsionStrength={2}
    twinkleIntensity={0.4}
    rotationSpeed={0.05}
    autoCenterRepulsion={0}
    transparent={true}
    blendMode="normal"
  />
</div> */}
      
      <div className="flex flex-col min-h-screen relative z-10">
        {!hideLayout && <Header />}

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />

            {/* Movie Details */}
            <Route
              path="/movies/:state/:movieName/:movieId/ticket"
              element={<MovieDetails />}
            />

            <Route path="/profile" element={<Profile />} />
            
            <Route path="/profile/:tab" element={<Profile />} />

            {/* Seat Layout */}
            <Route
              path="/movies/:movieId/:movieName/:state/theater/:theaterId/show/:showId/seat-layout"
              element={<SeatLayout />}
            />

            {/* Checkout */}
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>

        {!hideLayout && <Footer />}
      </div>
    </>
  );
}

export default App;