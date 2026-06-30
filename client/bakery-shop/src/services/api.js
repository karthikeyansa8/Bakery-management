import axios from "axios";

const api = axios.create({
    baseURL:"http://localhost:8000/fresh-bakes/",
    headers:{
        "Content-Type":"Application/json"
    },
    withCredentials:true
})


// Response Interceptors
api.interceptors.response.use(
    (response) => {

        return response
    },
    async (error) => {

        const originalrequest = error.config

        if (error.response?.status === 401 && 
            !originalrequest._retry && 
            !originalrequest.url.includes('/refresh/')){
            
            
            originalrequest._retry = true

            console.error("Response error :: ", error.response);


            try {
                // fetch new access token
                // const refreshtoken = localStorage.getItem('refreshtoken')
                // const response = await axios.post('http://127.0.0.1:8000/api/refresh/', { refresh: refreshtoken })
                
                
                const response = await api.post('/refresh/')
                
                //Set access token in Local Storage
                // localStorage.setItem('accesstoken', response.data.access)
                // console.log(response.data.access)

                // Re-try the original request
                // originalrequest.headers.Authorization = `Bearer ${response.data.access}`

                return api(originalrequest)

            } catch (refresherror) {
                // localStorage.clear()
               
                console.log('catchh')
                // return Promise.reject(refresherror)
            }
        }
        return Promise.reject(error)
    }
)


export default api