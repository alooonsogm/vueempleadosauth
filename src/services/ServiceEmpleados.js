import axios from "axios";
import Global from "@/Global";

export default class ServiceEmpleados {
    loginEmpleado(user, pass){
        return new Promise(function(resolve) {
            var body = {
                userName: user,
                password: pass,
            }

            var request = "Auth/Login";
            axios.post(Global.urlEmpleados + request, body).then(response => {
                console.log(response.data.response);
                resolve(response.data.response);
            })
        })
    }

    getPerfilEmpleado(token){
        return new Promise(function(resolve) {
            var request = "api/Empleados/PerfilEmpleado";
            axios.get(Global.urlEmpleados + request, {"Authorization": "bearer " + token}).then(response => {
                console.log("Perfil extraido: " + response.data);
                resolve(response.data);
            })
        })
    }
}