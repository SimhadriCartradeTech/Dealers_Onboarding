const { createApp } = Vue;

createApp({

    data(){

        return{

            isLoggedIn:false,

            username:"",
            password:"",
            captcha:"",

            generatedCaptcha:"",


            dealers:[],

            search:"",

            

            showModal:false,

            editMode:false,

            editId:null,

            dealer_name:"",
            email:"",
            phone:"",
            city:"",


            currentPage:1,

            perPage:10

        }

    },
    computed:{

        totalPages(){

            return Math.ceil(
                this.dealers.length
                / this.perPage
            )

        },

        paginatedDealers(){

            let start =
            (this.currentPage - 1)
            * this.perPage;

            let end =
            start + this.perPage;

            return this.dealers.slice(
                start,
                end
            )

        }

    },
    watch:{

        search(){

            this.currentPage = 1;

            this.fetchDealers();

        }

    },

    methods:{


        generateCaptcha(){

            let chars =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

            let captcha = "";

            for(let i = 0; i < 6; i++){

                captcha += chars.charAt(

                    Math.floor(
                        Math.random() * chars.length
                    )

                );

            }

            this.generatedCaptcha = captcha;

        },

        login(){

            axios.post(

                "http://localhost/dealers-onbording/backend/api/login.php",

                {
                    username:this.username,
                    password:this.password,
                    captcha:this.captcha,
                    generatedCaptcha:
                    this.generatedCaptcha
                }

            )

            .then(response => {
                this.generateCaptcha();

                if(response.data.status){

                    this.isLoggedIn = true;

                    this.fetchDealers();

                }else{

                    alert(response.data.message);

                }

            })

        },
        logout(){
                this.isLoggedIn=false;
                this.captcha="";
        },        fetchDealers(){

            axios.get(

                "http://localhost/dealers-onbording/backend/api/dealers.php",

                {
                    params:{
                        search:this.search
                    }
                }

            )

            .then(response => {

                if(Array.isArray(response.data)){

                    this.dealers = response.data;

                }else{

                    this.dealers = [];

                }

            })

            .catch(error => {

                console.log(error);

            })

        },

        openAddModal(){

            this.editMode = false;

            this.showModal = true;

            this.dealer_name = "";
            this.email = "";
            this.phone = "";
            this.city = "";

        },


        openEditModal(dealer){

            this.editMode = true;

            this.showModal = true;

            this.editId = dealer.id;

            this.dealer_name =
            dealer.dealer_name;

            this.email =
            dealer.email;

            this.phone =
            dealer.phone;

            this.city =
            dealer.city;

        },

        closeModal(){

            this.showModal = false;

        },


        addDealer(){

            axios.post(

                "http://localhost/dealers-onbording/backend/api/addDealer.php",

                {
                    dealer_name:this.dealer_name,
                    email:this.email,
                    phone:this.phone,
                    city:this.city
                }

            )

            .then(() => {

                this.fetchDealers();

                this.closeModal();

            })

        },


        updateDealer(){

            axios.post(

                "http://localhost/dealers-onbording/backend/api/editDealer.php",

                {
                    id:this.editId,
                    dealer_name:this.dealer_name,
                    email:this.email,
                    phone:this.phone,
                    city:this.city
                }

            )

            .then(() => {

                this.fetchDealers();

                this.closeModal();

            })

        },


        deleteDealer(id){

            let confirmDelete =
            confirm(
                "Are you sure you want to delete?"
            );

            if(confirmDelete){

                axios.post(

                    "http://localhost/dealers-onbording/backend/api/deleteDealer.php",

                    {
                        id:id
                    }

                )

                .then(() => {

                    this.fetchDealers();

                })

            }

        },


        nextPage(){

            if(this.currentPage
                < this.totalPages){

                this.currentPage++;

            }

        },

        prevPage(){

            if(this.currentPage > 1){

                this.currentPage--;

            }

        }

    },


    mounted(){

        this.generateCaptcha();

    }

}).mount("#app");