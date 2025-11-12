<template>
    <div>
        <div v-if="token == ''">
            {{ mandarAlFormulario() }}
        </div>

        <div v-else>
            <h1>Perfil del empleado</h1>
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Empleado</th>
                        <th>Apellido</th>
                        <th>Oficio</th>
                        <th>Salario</th>
                        <th>Director</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{{empleado.idEmpleado}}</td>
                        <td>{{empleado.apellido}}</td>
                        <td>{{empleado.oficio}}</td>
                        <td>{{empleado.salario}}</td>
                        <td>{{empleado.director}}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
import Global from '@/Global';
import ServiceEmpleados from '@/services/ServiceEmpleados';
const service = new ServiceEmpleados();

    export default {
        name: "PerfilComponent",
        data(){
            return {
                empleado: [],
                token: Global.token,
            }
        },
        mounted(){
            if(this.token != "") {
                service.getPerfilEmpleado(this.token).then(response => {
                    this.empleado = response;
                })
            }
        },
        methods: {
            mandarAlFormulario(){
                this.$router.push("login");
            }
        }
    }
</script>