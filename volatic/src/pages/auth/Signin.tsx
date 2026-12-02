
export const Signin = () =>{
    return(
        <div className="w-full h-screen flex justify-center items-center ">
                <div className="w-75 h-85 flex-col shadow-md justify-center items-center flex p-5 rounded-md">

                    <h3 className="text-2xl mb-5">LOGO </h3>

                    <h5 className="text-2xl mb-5">Sign into your Account</h5>
                    <form className="w-full" method="post" action={""}>
                    <div>
                        <p>Email:</p>
                        <input className="h-8.75 w-60 p-1.5 rounded-md border border-red-100 mb-3.75" type="text" />
                    </div>
                    <div>
                        <p>Password:</p>
                        <input className="h-8.75 w-60 p-1.5 rounded-md border border-red-100 mb-3.75" type="password" />
                    </div>

                    </form>
                    <p> Don't have an account <span className="cursor-pointer text-blue-500">Sign Up</span></p>
                </div>

        </div>
    )} 