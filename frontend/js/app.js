const { createApp } = Vue;

createApp({

    data(){

        return{

            // LOGIN

            isLoggedIn:false,

            username:"",
            password:"",
            captcha:"",

            generatedCaptcha:"",

            // DEALERS

            dealers:[],

            search:"",

            // MODAL

            showModal:false,

            editMode:false,

            editId:null,

            dealer_name:"",
            email:"",
            phone:"",
            city:"",

            // PAGINATION

            currentPage:1,

            perPage:10

        }

    },

    // computed:{

    //     // filteredDealers(){

    //     //     return this.dealers.filter(dealer =>

    //     //         dealer.dealer_name
    //     //         .toLowerCase()
    //     //         .includes(
    //     //             this.search.toLowerCase()
    //     //         )

    //     //     )

    //     // },
    //     fetchDealers(){

    //         axios.get(

    //             "http://localhost/dealers-onbording/backend/api/dealers.php",

    //             {
    //                 params:{
    //                     search:this.search
    //                 }
    //             }

    //         )

    //         .then(response => {

    //             this.dealers = response.data;

    //         })

    //     },

    //     totalPages(){

    //         return Math.ceil(
    //             this.filteredDealers.length
    //             / this.perPage
    //         )

    //     },

    //     paginatedDealers(){

    //         let start =
    //         (this.currentPage - 1)
    //         * this.perPage;

    //         let end =
    //         start + this.perPage;

    //         return this.filteredDealers.slice(
    //             start,
    //             end
    //         )

    //     }

    // },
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

        /*
        |--------------------------------------------------------------------------
        | CAPTCHA GENERATOR
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | LOGIN
        |--------------------------------------------------------------------------
        */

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

                // GENERATE NEW CAPTCHA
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
        },
        // fetchDealers(){

        //     axios.get(

        //         "http://localhost/dealers-onbording/backend/api/dealers.php?t="

        //         + new Date().getTime()

        //     )

        //     .then(response => {

        //         console.log(response.data);

        //         if(Array.isArray(response.data)){

        //             this.dealers = response.data;

        //         }else{

        //             this.dealers = [];

        //             console.log("Invalid Data");

        //         }

        //     })

        //     .catch(error => {

        //         console.log(error);

        //     })

        // },
        fetchDealers(){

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

        /*
        |--------------------------------------------------------------------------
        | OPEN ADD MODAL
        |--------------------------------------------------------------------------
        */

        openAddModal(){

            this.editMode = false;

            this.showModal = true;

            this.dealer_name = "";
            this.email = "";
            this.phone = "";
            this.city = "";

        },

        /*
        |--------------------------------------------------------------------------
        | OPEN EDIT MODAL
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | CLOSE MODAL
        |--------------------------------------------------------------------------
        */

        closeModal(){

            this.showModal = false;

        },

        /*
        |--------------------------------------------------------------------------
        | ADD DEALER
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | UPDATE DEALER
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | DELETE DEALER
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | PAGINATION
        |--------------------------------------------------------------------------
        */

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

    /*
    |--------------------------------------------------------------------------
    | PAGE LOAD
    |--------------------------------------------------------------------------
    */

    mounted(){

        this.generateCaptcha();

    }

}).mount("#app");