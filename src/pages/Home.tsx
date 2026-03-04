import { Link } from "react-router-dom"

const Home = () => {
  return (
    <>
      {/* Loader */}
      <div id="loader">
        <img src="/fish-loader.png" alt="Loading..." />
        <p>Loading DOT AQUATiCS...</p>
      </div>

      {/* Topbar */}
      <div className="topbar">
        <div className="logo">DOT AQUATiCS</div>

        <div className="auth-buttons">
          <a href="#loginModal" className="login-btn">Login</a>
          <a href="#signupModal" className="signup-btn">Sign Up</a>
        </div>
      </div>

      {/* Main Content */}
      <div className="content">

        <h1>Welcome to DOT AQUATiCS</h1>

        <p style={{fontFamily:"Segoe UI, Tahoma, Geneva, Verdana, sans-serif"}}>
          Welcome to Dot Aquatics At Dot Aquatics, we specialize in delivering
          premium-quality aquatic products sourced with care and expertise.
          Our commitment to excellence ensures freshness, quality, and
          professionalism in every selection. Experience refined service and
          exceptional standards—only at Dot Aquatics.
        </p>

        <Link to="/shop" className="start-btn">
          <button type="button">
            <span></span>
            START SHOP NOW AS GUEST
          </button>
        </Link>

      </div>

      {/* LOGIN MODAL */}
      <div id="loginModal" className="auth-modal">

        <div className="modal-content">

          <a href="#" className="close">&times;</a>

          <h2>Login</h2>

          <form id="loginForm">

            <input
              type="text"
              id="loginUsername"
              placeholder="Username"
              required
            />

            <input
              type="password"
              id="loginPassword"
              placeholder="Password"
              required
            />

            <button type="submit">Login</button>

          </form>

          <p className="auth-switch">
            Don’t have an account?
            <a href="#signupModal"> Sign up</a>
          </p>

        </div>

      </div>


      {/* SIGNUP MODAL */}
      <div id="signupModal" className="auth-modal">

        <div className="modal-content">

          <a href="#" className="close">&times;</a>

          <h2>Sign Up</h2>

          <form id="signupForm">

            <input
              type="text"
              id="signupUsername"
              placeholder="Username"
              required
            />

            <input
              type="email"
              id="signupEmail"
              placeholder="Email"
              required
            />

            <input
              type="password"
              id="signupPassword"
              placeholder="Password"
              required
            />

            <button type="submit">Sign Up</button>

          </form>

          <p className="auth-switch">
            Already have an account?
            <a href="#loginModal"> Login</a>
          </p>

        </div>

      </div>


      {/* POPUP */}
      <div id="uiPopup" className="ui-popup">
        <div className="ui-popup-box">
          <h3 id="popupTitle">Notice</h3>
          <p id="popupMessage">Message here</p>
          <button>OK</button>
        </div>
      </div>


      {/* CONFIRM POPUP */}
      <div id="confirmPopup" className="ui-popup">
        <div className="ui-popup-box">

          <h3 id="confirmTitle">Confirm</h3>

          <p id="confirmMessage">Are you sure?</p>

          <div style={{display:"flex", gap:"12px", justifyContent:"center"}}>
            <button id="confirmYesBtn" style={{background:"#22c55e"}}>Yes</button>
            <button style={{background:"#ef4444"}}>No</button>
          </div>

        </div>
      </div>

    </>
  )
}

export default Home