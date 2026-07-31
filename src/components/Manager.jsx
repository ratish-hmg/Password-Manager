import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";


const Manager = () => {
  const ref = useRef();
  const passref = useRef();

  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordarray, setpasswordarray] = useState([]);

  const getpasswords = async () => {
    const response = await fetch("http://localhost:3000/pass", { credentials: "include" });
    if (!response.ok) {
      return;
    }
    const passwords = await response.json();
    setpasswordarray(passwords.map(item => ({ ...item, site: item.Url, id: item._id })));
  }
  

 useEffect(() => {
  getpasswords();
 }, []);

  const ShowPassword = () => {
    alert("Showing Password..");
    passref.current.type = "text";
    console.log(ref.current.src);
    if (ref.current.src.includes("icons/eyecross.png")) {
      ref.current.src = "icons/eye.png";
      passref.current.type = "password";
    } else {
      ref.current.src = "icons/eyecross.png";
      passref.current.type = "text";
    }
  };

  const SavePassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      try {
        const method = form.id ? "PUT" : "POST";
        const url = form.id ? `http://localhost:3000/pass/${form.id}` : "http://localhost:3000/pass";
        const response = await fetch(url, {
          method,
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            site: form.site,
            username: form.username,
            password: form.password,
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          toast("Error saving password", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
          return;
        }

        const savedPassword = result.password || result;
        const normalizedPassword = { ...savedPassword, id: savedPassword._id || savedPassword.id };

        if (form.id) {
          setpasswordarray(passwordarray.map(item => item.id === form.id ? normalizedPassword : item));
        } else {
          setpasswordarray([...passwordarray, normalizedPassword]);
        }

        setform({ site: "", username: "", password: "" });
        toast("Password Saved !", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
      } catch {
        toast("Error: Password Not Saved..!!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
      }
    } else {
      toast("Error: Password Not Saved..!!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  const DeletePassword = async (id) => {
    let c = confirm("Do You Want To Delete Password?");
    if (c) {
      const response = await fetch("http://localhost:3000/pass", {
        method: "DELETE",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (response.ok) {
        setpasswordarray(passwordarray.filter(item => item.id !== id));
        toast("Password deleted..!", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
      } else {
        toast("Failed to delete password", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
      }
    }
  };

  const EditPassword = (id) => {
    const item = passwordarray.filter(i=>i.id===id)[0];
    setform({...item, site: item.Url, id:id})
    setpasswordarray(passwordarray.filter(item=>item.id!==id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const copytext = (text) => {
    toast("Text Copied To ClipBoard !", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  return (
    <>
      <ToastContainer
  position="top-right"
  autoClose={2000}  // or keep it at 5000 if you prefer
  hideProgressBar={false}
  closeOnClick
  pauseOnHover={false}
  pauseOnFocusLoss={false}
  draggable
  theme="dark"
  limit={3}      // optional: prevent toast spamming
/>

      <div className="absolute inset-0 -z-10 h-full w-full  bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>

      <div className="container  mx-auto bg-slate-800 w-100vw  md:max-w-4xl md:p-0">
        <div className="logo font-bold text-2xl text-white text-shadow-indigo-400 text-center">
          <span className="text-green-400">&lt;</span>
          <span>PassWordu</span>
          <span className="text-yellow-300">/&gt;</span>
        </div>
        <div className="text-white flex flex-col p-4 gap-3 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URl"
            className="bg-white  rounded-full border-r-green-500 p-3 py-1 text-black w-full"
            type="text"
            name="site"
            id="site"
          />
          <div className="flex gap-3 w-fit">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="bg-white  rounded-full border-r-green-500 p-3 py-1 text-black w-full"
              type="text"
              name="username"
              id="username"
            />

            <div className="relative w-fit text-black">
              <input
                ref={passref}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="bg-white  rounded-full border-r-green-500 p-3 py-1 text-black "
                type="password"
                name="password"
                id="password"
              />
              <span
                className="absolute right-2 top-1 cursor-pointer"
                onClick={ShowPassword}
              >
                <img
                  ref={ref}
                  width={25}
                  height={25}
                  src="icons/eye.png"
                  alt="Show"
                />
              </span>
            </div>
          </div>

          <button
            onClick={SavePassword}
            className="flex justify-center gap-1 cursor-pointer items-center hover:bg-green-400 bg-green-500  text-black font-bold  px-4 py-2  rounded-full w-fit "
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Save
          </button>
        </div>

        <div className="Passwords">
          <h2 className="text-white text-2xl py-2 md:px-1 font-bold">
            Your Passwords:
          </h2>
          {passwordarray.length === 0 && (
            <div className=" w-full bg-green-200">No Passwords To Show</div>
          )}
          {passwordarray.length != 0 && (
            <table className="table-auto  w-full bg-green-200 overflow-hidden rounded-md">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="py-2.5 ">Site</th>
                  <th className="py-2.5 ">Username</th>
                  <th className="py-2.5 ">Password</th>
                  <th className="py-2.5 ">Actions</th>
                </tr>
              </thead>
              <tbody>
                {passwordarray.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className="text-center border-1 py-2 border-white ">
                        <div className="flex items-center justify-between">
                          <a href={item.site} target="_blank">
                            <span>{item.site}</span>
                          </a>
                          <div
                            className="lord-icon-copy cursor-pointer"
                            onClick={() => {
                              copytext(item.site);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                              }}
                              src="https://Cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="text-center border-1 py-2 border-white ">
                        <div className="flex items-center justify-center gap-2">
                          <span>{item.username}</span>
                          <div
                            className="lord-icon-copy cursor-pointer"
                            onClick={() => {
                              copytext(item.username);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                              }}
                              src="https://Cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="text-center border-1 py-2 border-white ">
                        <div className="flex items-center justify-center gap-2">
                          <span>{"*".repeat(item.password.length)}</span>
                          <div
                            className="clord-icon-copy ursor-pointer "
                            onClick={() => {
                              copytext(item.password);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                              }}
                              src="https://Cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="text-center border-1 py-2 border-white ">
                        <span className="cursor-pointer mx-1"  onClick={() => {
                              EditPassword(item.id);
                            }}>
                          <lord-icon
                            src="https://cdn.lordicon.com/gwlusjdu.json"
                            trigger="hover"
                             style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                              }}></lord-icon>
                        </span>
                        <span className="cursor-pointer mx-1"  onClick={() => {
                              DeletePassword(item.id);
                            }}>
                          <lord-icon
                            src="https://cdn.lordicon.com/xyfswyxf.json"
                            trigger="hover"
                             style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                              }}
                          ></lord-icon>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
