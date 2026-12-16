const Login = () => {
  return (
    <>
     <section className="p-10">
  <div className="p-10 flex justify-center items-center mx-80 border rounded-2xl shadow-2xl w-120">

    <form className="flex flex-col gap-5 w-96">

      <div className="flex items-center justify-between">
        <label>Enter the Name</label>
        <input type="text" className="p-2 rounded border w-52" />
      </div>

      <div className="flex items-center justify-between">
        <label>Enter the Age</label>
        <input type="text" className="p-2 rounded border w-52" />
      </div>

      <div className="flex items-center justify-between">
        <label>Enter the Mobile</label>
        <input type="text" className="p-2 rounded border w-52" />
      </div>

      <div className="flex items-center justify-between">
        <label>Enter the Email</label>
        <input type="email" className="p-2 rounded border w-52" />
      </div>
         <button className="bg-blue-700 w-30 mx-30 rounded-lg p-2 mt-3">
        Register
      </button>
      

    </form>

  </div>
</section>
    </>
  );
};

export default Login;