const Navbar = () => {

    const username = localStorage.getItem("username");
    
    // const username = "Karthikeyan"
    
    return (

        <div className="bg-white shadow flex justify-between items-center px-8 py-5">

            <h2 className="text-2xl font-bold">

                Bakery Management System

            </h2>

            <div>

                Welcome, <span className="font-bold ml-2">
                    {username?.toUpperCase()} </span>

            </div>

        </div>

    );

};

export default Navbar;