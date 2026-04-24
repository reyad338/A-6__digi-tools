

const NavBar = () => {
  return (
    <div className="navbar bg-white px-6 md:px-10 shadow-sm">

      <div className="navbar-start">

        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            ☰
          </label>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-3 shadow bg-white rounded-box w-52"
          >
            <li><a>Home</a></li>
            <li><a>About</a></li>
            <li><a>Services</a></li>
            <li><a>Contact</a></li>
          </ul>
        </div>

        <a className="text-xl md:text-2xl font-bold text-purple-600">
          DigiTools
        </a>
      </div>


      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-8 text-gray-700 font-medium">
          <li><a>Home</a></li>
          <li><a>About</a></li>
          <li><a>Services</a></li>
          <li><a>Contact</a></li>
        </ul>
      </div>

      <div className="navbar-end gap-3">

        <a className="hidden sm:block text-gray-700 font-medium">
          <span>Log in</span>
        </a>


        <a className="btn bg-purple-600 hover:bg-purple-700 text-white rounded-full px-5 border-none">
          Get Started
        </a>
      </div>

    </div>
  );
};


export default NavBar;







// rsc❌ rafce✔️