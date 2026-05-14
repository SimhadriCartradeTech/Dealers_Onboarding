<!DOCTYPE html>
<html>

<head>

    <title>Dealer Onboarding</title>

    <link rel="stylesheet" href="css/style.css">

</head>

<body>

<div id="app">

    <!-- LOGIN PAGE -->

    <div v-if="!isLoggedIn" class="login-box">

        <h2>Login</h2>

        <input v-model="username" placeholder="Username">
        <input type="password" v-model="password" placeholder="Password">

        <div class="captcha-box">

            <h3>{{ generatedCaptcha }}</h3>

            <button
                class="refresh-btn"
                @click="generateCaptcha"
            >
                ↻
            </button>

        </div>

        <input v-model="captcha" placeholder="Enter Captcha">

        <button @click="login">

            Login

        </button>

    </div>

    <!-- DASHBOARD -->

    <div v-if="isLoggedIn">

        <h1>Dealer Dashboard</h1>

        <!-- SEARCH -->

        <input
            v-model="search" placeholder="Search Dealer">

        <!-- ADD BUTTON -->

        <button @click="openAddModal">

            Add Dealer

        </button>

        <button @click="logout" class="logoutbtn">
            logout
        </button>

        <br><br>

        <!-- TABLE -->

        <table>

            <tr>

                <th>S.NO</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>City</th>
                <th>Actions</th>

            </tr>

            <tr
                v-for="(dealer,index) in paginatedDealers"
                :key="dealer.id"
            >

                <!-- CONTINUOUS SERIAL NUMBER -->

                <td>

                    {{ ((currentPage - 1) * perPage) + index + 1 }}

                </td>

                <td>{{ dealer.dealer_name }}</td>

                <td>{{ dealer.email }}</td>

                <td>{{ dealer.phone }}</td>

                <td>{{ dealer.city }}</td>

                <td>

                    <button
                        @click="openEditModal(dealer)"
                    >
                        Edit
                    </button>

                    <button
                        @click="deleteDealer(dealer.id)"
                    >
                        Delete
                    </button>

                </td>

            </tr>

        </table>

        <!-- PAGINATION -->

        <br>

        <button
            @click="prevPage"
            :disabled="currentPage == 1"
        >
            Prev
        </button>

        Page {{ currentPage }}

        <button
            @click="nextPage"
            :disabled="currentPage >= totalPages"
        >
            Next
        </button>

    </div>

    <!-- MODAL -->

    <div
        v-if="showModal"
        class="modal"
    >

        <div class="modal-content">

            <h2>

                {{ editMode ? 'Edit Dealer' : 'Add Dealer' }}

            </h2>

            <input
                v-model="dealer_name"
                placeholder="Dealer Name"
            >

            <input
                v-model="email"
                placeholder="Email"
            >

            <input
                v-model="phone"
                placeholder="Phone"
            >

            <input
                v-model="city"
                placeholder="City"
            >

            <!-- SAVE -->

            <button
                v-if="!editMode"
                @click="addDealer"
            >
                Save
            </button>

            <!-- UPDATE -->

            <button
                v-if="editMode"
                @click="updateDealer"
            >
                Update
            </button>

            <!-- CLOSE -->

            <button
                @click="closeModal"
            >
                Close
            </button>

        </div>

    </div>

</div>

<!-- LOCAL FILES -->

<script src="js/vue.js"></script>

<script src="js/axios.js"></script>

<script src="js/app.js"></script>

</body>
</html>