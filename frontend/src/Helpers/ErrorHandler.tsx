import axios from "axios";
import {toast} from "react-toastify";

export const handleError = (err: any) => {
    if (axios.isAxiosError(err))
    {
        var response = err.response;

        if (Array.isArray(response?.data.errors)){
            for (let val of response.data.errors)
            {
                toast.warning(val.description);
            }
        }
        else if (typeof response?.data.errors === "object")
        {
            for (let e in response?.data.errors)
            {
                toast.warning(response.data.errors[e][0]);
            }
        }
        else if (response?.data)
        {
            toast.warning(response.data);
        }
        else if (response?.status === 401)
        {
            toast.warning("Please login");
            window.history.pushState({}, "LoginPage", "/login");
        }
        else if (response)
        {
            toast.warning(response?.data);
        }
    }
}