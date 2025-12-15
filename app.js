

    function changeMatrixSize() {
        let size = document.getElementById("matrix-size").value;

        if (size === "2") {
            // alert(2);

            document.getElementById("matrix-a").style.display = "grid";
            document.getElementById("matrix-b").style.display = "grid";
            document.getElementById("matrix-result").style.display = "grid";

            document.getElementById("matrix-a-3").style.display = "none";
            document.getElementById("matrix-b-3").style.display = "none";
            document.getElementById("matrix-result-3").style.display = "none";

            document.getElementById("matrix-a-4").style.display = "none";
            document.getElementById("matrix-b-4").style.display = "none";
            document.getElementById("matrix-result-4").style.display = "none";

        }
        else if (size === "3") {
            // alert(3);

            document.getElementById("matrix-a").style.display = "none";
            document.getElementById("matrix-b").style.display = "none";
            document.getElementById("matrix-result").style.display = "none";

            document.getElementById("matrix-a-3").style.display = "grid";
            document.getElementById("matrix-b-3").style.display = "grid";
            document.getElementById("matrix-result-3").style.display = "grid";

            document.getElementById("matrix-a-4").style.display = "none";
            document.getElementById("matrix-b-4").style.display = "none";
            document.getElementById("matrix-result-4").style.display = "none";

        }
        else if (size === "4") {
            // alert(4);

            document.getElementById("matrix-a").style.display = "none";
            document.getElementById("matrix-b").style.display = "none";
            document.getElementById("matrix-result").style.display = "none";

            document.getElementById("matrix-a-3").style.display = "none";
            document.getElementById("matrix-b-3").style.display = "none";
            document.getElementById("matrix-result-3").style.display = "none";

            document.getElementById("matrix-a-4").style.display = "grid";
            document.getElementById("matrix-b-4").style.display = "grid";
            document.getElementById("matrix-result-4").style.display = "grid";
        }
    }

    function getMatrixSize() {
        return document.getElementById("matrix-size").value;
    }

    /* ================= ADDITION ================= */

    function Addition() {

        let size = getMatrixSize();

        if (size === "2") {
            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1").value;
            matrix_1[1] = document.getElementById("matrix_2").value;
            matrix_1[2] = document.getElementById("matrix_3").value;
            matrix_1[3] = document.getElementById("matrix_4").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_5").value;
            matrix_2[1] = document.getElementById("matrix_6").value;
            matrix_2[2] = document.getElementById("matrix_7").value;
            matrix_2[3] = document.getElementById("matrix_8").value;

            let result = [];
            result[0] = Number(matrix_1[0]) + Number(matrix_2[0]);
            result[1] = Number(matrix_1[1]) + Number(matrix_2[1]);
            result[2] = Number(matrix_1[2]) + Number(matrix_2[2]);
            result[3] = Number(matrix_1[3]) + Number(matrix_2[3]);

            document.getElementById("matrix_result_0").value = result[0];
            document.getElementById("matrix_result_1").value = result[1];
            document.getElementById("matrix_result_2").value = result[2];
            document.getElementById("matrix_result_3").value = result[3];
        } else if (size === "3") {
            // alert("33")

            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1_3").value;
            matrix_1[1] = document.getElementById("matrix_2_3").value;
            matrix_1[2] = document.getElementById("matrix_3_3").value;
            matrix_1[3] = document.getElementById("matrix_4_3").value;
            matrix_1[4] = document.getElementById("matrix_5_3").value;
            matrix_1[5] = document.getElementById("matrix_6_3").value;
            matrix_1[6] = document.getElementById("matrix_7_3").value;
            matrix_1[7] = document.getElementById("matrix_8_3").value;
            matrix_1[8] = document.getElementById("matrix_9_3").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_10_3").value;
            matrix_2[1] = document.getElementById("matrix_11_3").value;
            matrix_2[2] = document.getElementById("matrix_12_3").value;
            matrix_2[3] = document.getElementById("matrix_13_3").value;
            matrix_2[4] = document.getElementById("matrix_14_3").value;
            matrix_2[5] = document.getElementById("matrix_15_3").value;
            matrix_2[6] = document.getElementById("matrix_16_3").value;
            matrix_2[7] = document.getElementById("matrix_17_3").value;
            matrix_2[8] = document.getElementById("matrix_18_3").value;

            let result = [];
            result[0] = Number(matrix_1[0]) + Number(matrix_2[0]);
            result[1] = Number(matrix_1[1]) + Number(matrix_2[1]);
            result[2] = Number(matrix_1[2]) + Number(matrix_2[2]);
            result[3] = Number(matrix_1[3]) + Number(matrix_2[3]);
            result[4] = Number(matrix_1[4]) + Number(matrix_2[4]);
            result[5] = Number(matrix_1[5]) + Number(matrix_2[5]);
            result[6] = Number(matrix_1[6]) + Number(matrix_2[6]);
            result[7] = Number(matrix_1[7]) + Number(matrix_2[7]);
            result[8] = Number(matrix_1[8]) + Number(matrix_2[8]);

            document.getElementById("matrix_result_0_3").value = result[0];
            document.getElementById("matrix_result_1_3").value = result[1];
            document.getElementById("matrix_result_2_3").value = result[2];
            document.getElementById("matrix_result_3_3").value = result[3];
            document.getElementById("matrix_result_4_3").value = result[4];
            document.getElementById("matrix_result_5_3").value = result[5];
            document.getElementById("matrix_result_6_3").value = result[6];
            document.getElementById("matrix_result_7_3").value = result[7];
            document.getElementById("matrix_result_8_3").value = result[8];


        } else if (size === "4") {
            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1_4").value;
            matrix_1[1] = document.getElementById("matrix_2_4").value;
            matrix_1[2] = document.getElementById("matrix_3_4").value;
            matrix_1[3] = document.getElementById("matrix_4_4").value;
            matrix_1[4] = document.getElementById("matrix_5_4").value;
            matrix_1[5] = document.getElementById("matrix_6_4").value;
            matrix_1[6] = document.getElementById("matrix_7_4").value;
            matrix_1[7] = document.getElementById("matrix_8_4").value;
            matrix_1[8] = document.getElementById("matrix_9_4").value;
            matrix_1[9] = document.getElementById("matrix_10_4").value;
            matrix_1[10] = document.getElementById("matrix_11_4").value;
            matrix_1[11] = document.getElementById("matrix_12_4").value;
            matrix_1[12] = document.getElementById("matrix_13_4").value;
            matrix_1[13] = document.getElementById("matrix_14_4").value;
            matrix_1[14] = document.getElementById("matrix_15_4").value;
            matrix_1[15] = document.getElementById("matrix_16_4").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_17_4").value;
            matrix_2[1] = document.getElementById("matrix_18_4").value;
            matrix_2[2] = document.getElementById("matrix_19_4").value;
            matrix_2[3] = document.getElementById("matrix_20_4").value;
            matrix_2[4] = document.getElementById("matrix_21_4").value;
            matrix_2[5] = document.getElementById("matrix_22_4").value;
            matrix_2[6] = document.getElementById("matrix_23_4").value;
            matrix_2[7] = document.getElementById("matrix_24_4").value;
            matrix_2[8] = document.getElementById("matrix_25_4").value;
            matrix_2[9] = document.getElementById("matrix_26_4").value;
            matrix_2[10] = document.getElementById("matrix_27_4").value;
            matrix_2[11] = document.getElementById("matrix_28_4").value;
            matrix_2[12] = document.getElementById("matrix_29_4").value;
            matrix_2[13] = document.getElementById("matrix_30_4").value;
            matrix_2[14] = document.getElementById("matrix_31_4").value;
            matrix_2[15] = document.getElementById("matrix_32_4").value;

            let result = [];
            result[0] = Number(matrix_1[0]) + Number(matrix_2[0]);
            result[1] = Number(matrix_1[1]) + Number(matrix_2[1]);
            result[2] = Number(matrix_1[2]) + Number(matrix_2[2]);
            result[3] = Number(matrix_1[3]) + Number(matrix_2[3]);
            result[4] = Number(matrix_1[4]) + Number(matrix_2[4]);
            result[5] = Number(matrix_1[5]) + Number(matrix_2[5]);
            result[6] = Number(matrix_1[6]) + Number(matrix_2[6]);
            result[7] = Number(matrix_1[7]) + Number(matrix_2[7]);
            result[8] = Number(matrix_1[8]) + Number(matrix_2[8]);
            result[9] = Number(matrix_1[9]) + Number(matrix_2[9]);
            result[10] = Number(matrix_1[10]) + Number(matrix_2[10]);
            result[11] = Number(matrix_1[11]) + Number(matrix_2[11]);
            result[12] = Number(matrix_1[12]) + Number(matrix_2[12]);
            result[13] = Number(matrix_1[13]) + Number(matrix_2[13]);
            result[14] = Number(matrix_1[14]) + Number(matrix_2[14]);
            result[15] = Number(matrix_1[15]) + Number(matrix_2[15]);

            document.getElementById("matrix_result_0_4").value = result[0];
            document.getElementById("matrix_result_1_4").value = result[1];
            document.getElementById("matrix_result_2_4").value = result[2];
            document.getElementById("matrix_result_3_4").value = result[3];
            document.getElementById("matrix_result_4_4").value = result[4];
            document.getElementById("matrix_result_5_4").value = result[5];
            document.getElementById("matrix_result_6_4").value = result[6];
            document.getElementById("matrix_result_7_4").value = result[7];
            document.getElementById("matrix_result_8_4").value = result[8];
            document.getElementById("matrix_result_9_4").value = result[9];
            document.getElementById("matrix_result_10_4").value = result[10];
            document.getElementById("matrix_result_11_4").value = result[11];
            document.getElementById("matrix_result_12_4").value = result[12];
            document.getElementById("matrix_result_13_4").value = result[13];
            document.getElementById("matrix_result_14_4").value = result[14];
            document.getElementById("matrix_result_15_4").value = result[15];

        }


    }

    /* ================= SUBTRACTION ================= */

    function subtraction() {
        let size = getMatrixSize();
        if (size === "2") {


            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1").value;
            matrix_1[1] = document.getElementById("matrix_2").value;
            matrix_1[2] = document.getElementById("matrix_3").value;
            matrix_1[3] = document.getElementById("matrix_4").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_5").value;
            matrix_2[1] = document.getElementById("matrix_6").value;
            matrix_2[2] = document.getElementById("matrix_7").value;
            matrix_2[3] = document.getElementById("matrix_8").value;

            let result = [];
            result[0] = Number(matrix_1[0]) - Number(matrix_2[0]);
            result[1] = Number(matrix_1[1]) - Number(matrix_2[1]);
            result[2] = Number(matrix_1[2]) - Number(matrix_2[2]);
            result[3] = Number(matrix_1[3]) - Number(matrix_2[3]);

            document.getElementById("matrix_result_0").value = result[0];
            document.getElementById("matrix_result_1").value = result[1];
            document.getElementById("matrix_result_2").value = result[2];
            document.getElementById("matrix_result_3").value = result[3];
        }

        else if (size === "3") {
            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1_3").value;
            matrix_1[1] = document.getElementById("matrix_2_3").value;
            matrix_1[2] = document.getElementById("matrix_3_3").value;
            matrix_1[3] = document.getElementById("matrix_4_3").value;
            matrix_1[4] = document.getElementById("matrix_5_3").value;
            matrix_1[5] = document.getElementById("matrix_6_3").value;
            matrix_1[6] = document.getElementById("matrix_7_3").value;
            matrix_1[7] = document.getElementById("matrix_8_3").value;
            matrix_1[8] = document.getElementById("matrix_9_3").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_10_3").value;
            matrix_2[1] = document.getElementById("matrix_11_3").value;
            matrix_2[2] = document.getElementById("matrix_12_3").value;
            matrix_2[3] = document.getElementById("matrix_13_3").value;
            matrix_2[4] = document.getElementById("matrix_14_3").value;
            matrix_2[5] = document.getElementById("matrix_15_3").value;
            matrix_2[6] = document.getElementById("matrix_16_3").value;
            matrix_2[7] = document.getElementById("matrix_17_3").value;
            matrix_2[8] = document.getElementById("matrix_18_3").value;

            let result = [];
            result[0] = Number(matrix_1[0]) - Number(matrix_2[0]);
            result[1] = Number(matrix_1[1]) - Number(matrix_2[1]);
            result[2] = Number(matrix_1[2]) - Number(matrix_2[2]);
            result[3] = Number(matrix_1[3]) - Number(matrix_2[3]);
            result[4] = Number(matrix_1[4]) - Number(matrix_2[4]);
            result[5] = Number(matrix_1[5]) - Number(matrix_2[5]);
            result[6] = Number(matrix_1[6]) - Number(matrix_2[6]);
            result[7] = Number(matrix_1[7]) - Number(matrix_2[7]);
            result[8] = Number(matrix_1[8]) - Number(matrix_2[8]);

            document.getElementById("matrix_result_0_3").value = result[0];
            document.getElementById("matrix_result_1_3").value = result[1];
            document.getElementById("matrix_result_2_3").value = result[2];
            document.getElementById("matrix_result_3_3").value = result[3];
            document.getElementById("matrix_result_4_3").value = result[4];
            document.getElementById("matrix_result_5_3").value = result[5];
            document.getElementById("matrix_result_6_3").value = result[6];
            document.getElementById("matrix_result_7_3").value = result[7];
            document.getElementById("matrix_result_8_3").value = result[8];

        } else if (size === "4") {
            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1_4").value;
            matrix_1[1] = document.getElementById("matrix_2_4").value;
            matrix_1[2] = document.getElementById("matrix_3_4").value;
            matrix_1[3] = document.getElementById("matrix_4_4").value;
            matrix_1[4] = document.getElementById("matrix_5_4").value;
            matrix_1[5] = document.getElementById("matrix_6_4").value;
            matrix_1[6] = document.getElementById("matrix_7_4").value;
            matrix_1[7] = document.getElementById("matrix_8_4").value;
            matrix_1[8] = document.getElementById("matrix_9_4").value;
            matrix_1[9] = document.getElementById("matrix_10_4").value;
            matrix_1[10] = document.getElementById("matrix_11_4").value;
            matrix_1[11] = document.getElementById("matrix_12_4").value;
            matrix_1[12] = document.getElementById("matrix_13_4").value;
            matrix_1[13] = document.getElementById("matrix_14_4").value;
            matrix_1[14] = document.getElementById("matrix_15_4").value;
            matrix_1[15] = document.getElementById("matrix_16_4").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_17_4").value;
            matrix_2[1] = document.getElementById("matrix_18_4").value;
            matrix_2[2] = document.getElementById("matrix_19_4").value;
            matrix_2[3] = document.getElementById("matrix_20_4").value;
            matrix_2[4] = document.getElementById("matrix_21_4").value;
            matrix_2[5] = document.getElementById("matrix_22_4").value;
            matrix_2[6] = document.getElementById("matrix_23_4").value;
            matrix_2[7] = document.getElementById("matrix_24_4").value;
            matrix_2[8] = document.getElementById("matrix_25_4").value;
            matrix_2[9] = document.getElementById("matrix_26_4").value;
            matrix_2[10] = document.getElementById("matrix_27_4").value;
            matrix_2[11] = document.getElementById("matrix_28_4").value;
            matrix_2[12] = document.getElementById("matrix_29_4").value;
            matrix_2[13] = document.getElementById("matrix_30_4").value;
            matrix_2[14] = document.getElementById("matrix_31_4").value;
            matrix_2[15] = document.getElementById("matrix_32_4").value;

            let result = [];
            result[0] = Number(matrix_1[0]) - Number(matrix_2[0]);
            result[1] = Number(matrix_1[1]) - Number(matrix_2[1]);
            result[2] = Number(matrix_1[2]) - Number(matrix_2[2]);
            result[3] = Number(matrix_1[3]) - Number(matrix_2[3]);
            result[4] = Number(matrix_1[4]) - Number(matrix_2[4]);
            result[5] = Number(matrix_1[5]) - Number(matrix_2[5]);
            result[6] = Number(matrix_1[6]) - Number(matrix_2[6]);
            result[7] = Number(matrix_1[7]) - Number(matrix_2[7]);
            result[8] = Number(matrix_1[8]) - Number(matrix_2[8]);
            result[9] = Number(matrix_1[9]) - Number(matrix_2[9]);
            result[10] = Number(matrix_1[10]) - Number(matrix_2[10]);
            result[11] = Number(matrix_1[11]) - Number(matrix_2[11]);
            result[12] = Number(matrix_1[12]) - Number(matrix_2[12]);
            result[13] = Number(matrix_1[13]) - Number(matrix_2[13]);
            result[14] = Number(matrix_1[14]) - Number(matrix_2[14]);
            result[15] = Number(matrix_1[15]) - Number(matrix_2[15]);

            document.getElementById("matrix_result_0_4").value = result[0];
            document.getElementById("matrix_result_1_4").value = result[1];
            document.getElementById("matrix_result_2_4").value = result[2];
            document.getElementById("matrix_result_3_4").value = result[3];
            document.getElementById("matrix_result_4_4").value = result[4];
            document.getElementById("matrix_result_5_4").value = result[5];
            document.getElementById("matrix_result_6_4").value = result[6];
            document.getElementById("matrix_result_7_4").value = result[7];
            document.getElementById("matrix_result_8_4").value = result[8];
            document.getElementById("matrix_result_9_4").value = result[9];
            document.getElementById("matrix_result_10_4").value = result[10];
            document.getElementById("matrix_result_11_4").value = result[11];
            document.getElementById("matrix_result_12_4").value = result[12];
            document.getElementById("matrix_result_13_4").value = result[13];
            document.getElementById("matrix_result_14_4").value = result[14];
            document.getElementById("matrix_result_15_4").value = result[15];

        }
    }

    /* ================= MULTIPLICATION ================= */

    function multiplication() {
        let size = getMatrixSize();
        if (size === "2") {
            let M_a = [];
            M_a[0] = document.getElementById("matrix_1").value;
            M_a[1] = document.getElementById("matrix_2").value;
            M_a[2] = document.getElementById("matrix_3").value;
            M_a[3] = document.getElementById("matrix_4").value;

            let M_B = [];
            M_B[0] = document.getElementById("matrix_5").value;
            M_B[1] = document.getElementById("matrix_6").value;
            M_B[2] = document.getElementById("matrix_7").value;
            M_B[3] = document.getElementById("matrix_8").value;

            let result = [];

            result[0] = Number(M_a[0]) * Number(M_B[0]) + Number(M_a[1]) * Number(M_B[2]);
            result[1] = Number(M_a[0]) * Number(M_B[1]) + Number(M_a[1]) * Number(M_B[3]);
            result[2] = Number(M_a[2]) * Number(M_B[0]) + Number(M_a[3]) * Number(M_B[2]);
            result[3] = Number(M_a[2]) * Number(M_B[1]) + Number(M_a[3]) * Number(M_B[3]);

            document.getElementById("matrix_result_0").value = result[0];
            document.getElementById("matrix_result_1").value = result[1];
            document.getElementById("matrix_result_2").value = result[2];
            document.getElementById("matrix_result_3").value = result[3];
        }
        else if (size === "3") {
            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1_3").value;
            matrix_1[1] = document.getElementById("matrix_2_3").value;
            matrix_1[2] = document.getElementById("matrix_3_3").value;
            matrix_1[3] = document.getElementById("matrix_4_3").value;
            matrix_1[4] = document.getElementById("matrix_5_3").value;
            matrix_1[5] = document.getElementById("matrix_6_3").value;
            matrix_1[6] = document.getElementById("matrix_7_3").value;
            matrix_1[7] = document.getElementById("matrix_8_3").value;
            matrix_1[8] = document.getElementById("matrix_9_3").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_10_3").value;
            matrix_2[1] = document.getElementById("matrix_11_3").value;
            matrix_2[2] = document.getElementById("matrix_12_3").value;
            matrix_2[3] = document.getElementById("matrix_13_3").value;
            matrix_2[4] = document.getElementById("matrix_14_3").value;
            matrix_2[5] = document.getElementById("matrix_15_3").value;
            matrix_2[6] = document.getElementById("matrix_16_3").value;
            matrix_2[7] = document.getElementById("matrix_17_3").value;
            matrix_2[8] = document.getElementById("matrix_18_3").value;

            let result = [];
            result[0] = Number(matrix_1[0]) * Number(matrix_2[0]) + Number(matrix_1[1]) * Number(matrix_2[3]) + Number(matrix_1[2]) * Number(matrix_2[6]);
            result[1] = Number(matrix_1[0]) * Number(matrix_2[1]) + Number(matrix_1[1]) * Number(matrix_2[4]) + Number(matrix_1[2]) * Number(matrix_2[7]);
            result[2] = Number(matrix_1[0]) * Number(matrix_2[2]) + Number(matrix_1[1]) * Number(matrix_2[5]) + Number(matrix_1[2]) * Number(matrix_2[8]);

            result[3] = Number(matrix_1[3]) * Number(matrix_2[0]) + Number(matrix_1[4]) * Number(matrix_2[3]) + Number(matrix_1[5]) * Number(matrix_2[6]);
            result[4] = Number(matrix_1[3]) * Number(matrix_2[1]) + Number(matrix_1[4]) * Number(matrix_2[4]) + Number(matrix_1[5]) * Number(matrix_2[7]);
            result[5] = Number(matrix_1[3]) * Number(matrix_2[2]) + Number(matrix_1[4]) * Number(matrix_2[5]) + Number(matrix_1[5]) * Number(matrix_2[8]);

            result[6] = Number(matrix_1[6]) * Number(matrix_2[0]) + Number(matrix_1[7]) * Number(matrix_2[3]) + Number(matrix_1[8]) * Number(matrix_2[6]);
            result[7] = Number(matrix_1[6]) * Number(matrix_2[1]) + Number(matrix_1[7]) * Number(matrix_2[4]) + Number(matrix_1[8]) * Number(matrix_2[7]);
            result[8] = Number(matrix_1[6]) * Number(matrix_2[2]) + Number(matrix_1[7]) * Number(matrix_2[5]) + Number(matrix_1[8]) * Number(matrix_2[8]);

            document.getElementById("matrix_result_0_3").value = result[0];
            document.getElementById("matrix_result_1_3").value = result[1];
            document.getElementById("matrix_result_2_3").value = result[2];
            document.getElementById("matrix_result_3_3").value = result[3];
            document.getElementById("matrix_result_4_3").value = result[4];
            document.getElementById("matrix_result_5_3").value = result[5];
            document.getElementById("matrix_result_6_3").value = result[6];
            document.getElementById("matrix_result_7_3").value = result[7];
            document.getElementById("matrix_result_8_3").value = result[8];

        } else if (size === "4") {
            let matrix_1 = [];
            matrix_1[0] = document.getElementById("matrix_1_4").value;
            matrix_1[1] = document.getElementById("matrix_2_4").value;
            matrix_1[2] = document.getElementById("matrix_3_4").value;
            matrix_1[3] = document.getElementById("matrix_4_4").value;
            matrix_1[4] = document.getElementById("matrix_5_4").value;
            matrix_1[5] = document.getElementById("matrix_6_4").value;
            matrix_1[6] = document.getElementById("matrix_7_4").value;
            matrix_1[7] = document.getElementById("matrix_8_4").value;
            matrix_1[8] = document.getElementById("matrix_9_4").value;
            matrix_1[9] = document.getElementById("matrix_10_4").value;
            matrix_1[10] = document.getElementById("matrix_11_4").value;
            matrix_1[11] = document.getElementById("matrix_12_4").value;
            matrix_1[12] = document.getElementById("matrix_13_4").value;
            matrix_1[13] = document.getElementById("matrix_14_4").value;
            matrix_1[14] = document.getElementById("matrix_15_4").value;
            matrix_1[15] = document.getElementById("matrix_16_4").value;

            let matrix_2 = [];
            matrix_2[0] = document.getElementById("matrix_17_4").value;
            matrix_2[1] = document.getElementById("matrix_18_4").value;
            matrix_2[2] = document.getElementById("matrix_19_4").value;
            matrix_2[3] = document.getElementById("matrix_20_4").value;
            matrix_2[4] = document.getElementById("matrix_21_4").value;
            matrix_2[5] = document.getElementById("matrix_22_4").value;
            matrix_2[6] = document.getElementById("matrix_23_4").value;
            matrix_2[7] = document.getElementById("matrix_24_4").value;
            matrix_2[8] = document.getElementById("matrix_25_4").value;
            matrix_2[9] = document.getElementById("matrix_26_4").value;
            matrix_2[10] = document.getElementById("matrix_27_4").value;
            matrix_2[11] = document.getElementById("matrix_28_4").value;
            matrix_2[12] = document.getElementById("matrix_29_4").value;
            matrix_2[13] = document.getElementById("matrix_30_4").value;
            matrix_2[14] = document.getElementById("matrix_31_4").value;
            matrix_2[15] = document.getElementById("matrix_32_4").value;

            let result = [];
            result[0] = Number(matrix_1[0]) * Number(matrix_2[0]) + Number(matrix_1[1]) * Number(matrix_2[4]) + Number(matrix_1[2]) * Number(matrix_2[8]) + Number(matrix_1[3]) * Number(matrix_2[12]);
            result[1] = Number(matrix_1[0]) * Number(matrix_2[1]) + Number(matrix_1[1]) * Number(matrix_2[5]) + Number(matrix_1[2]) * Number(matrix_2[9]) + Number(matrix_1[3]) * Number(matrix_2[13]);
            result[2] = Number(matrix_1[0]) * Number(matrix_2[2]) + Number(matrix_1[1]) * Number(matrix_2[6]) + Number(matrix_1[2]) * Number(matrix_2[10]) + Number(matrix_1[3]) * Number(matrix_2[14]);
            result[3] = Number(matrix_1[0]) * Number(matrix_2[3]) + Number(matrix_1[1]) * Number(matrix_2[7]) + Number(matrix_1[2]) * Number(matrix_2[11]) + Number(matrix_1[3]) * Number(matrix_2[15]);

            result[4] = Number(matrix_1[4]) * Number(matrix_2[0]) + Number(matrix_1[5]) * Number(matrix_2[4]) + Number(matrix_1[6]) * Number(matrix_2[8]) + Number(matrix_1[7]) * Number(matrix_2[12]);
            result[5] = Number(matrix_1[4]) * Number(matrix_2[1]) + Number(matrix_1[5]) * Number(matrix_2[5]) + Number(matrix_1[6]) * Number(matrix_2[9]) + Number(matrix_1[7]) * Number(matrix_2[13]);
            result[6] = Number(matrix_1[4]) * Number(matrix_2[2]) + Number(matrix_1[5]) * Number(matrix_2[6]) + Number(matrix_1[6]) * Number(matrix_2[10]) + Number(matrix_1[7]) * Number(matrix_2[14]);
            result[7] = Number(matrix_1[4]) * Number(matrix_2[3]) + Number(matrix_1[5]) * Number(matrix_2[7]) + Number(matrix_1[6]) * Number(matrix_2[11]) + Number(matrix_1[7]) * Number(matrix_2[15]);

            result[8] = Number(matrix_1[8]) * Number(matrix_2[0]) + Number(matrix_1[9]) * Number(matrix_2[4]) + Number(matrix_1[10]) * Number(matrix_2[8]) + Number(matrix_1[11]) * Number(matrix_2[12]);
            result[9] = Number(matrix_1[8]) * Number(matrix_2[1]) + Number(matrix_1[9]) * Number(matrix_2[5]) + Number(matrix_1[10]) * Number(matrix_2[9]) + Number(matrix_1[11]) * Number(matrix_2[13]);
            result[10] = Number(matrix_1[8]) * Number(matrix_2[2]) + Number(matrix_1[9]) * Number(matrix_2[6]) + Number(matrix_1[10]) * Number(matrix_2[10]) + Number(matrix_1[11]) * Number(matrix_2[14]);
            result[11] = Number(matrix_1[8]) * Number(matrix_2[3]) + Number(matrix_1[9]) * Number(matrix_2[7]) + Number(matrix_1[10]) * Number(matrix_2[11]) + Number(matrix_1[11]) * Number(matrix_2[15]);

            result[12] = Number(matrix_1[12]) * Number(matrix_2[0]) + Number(matrix_1[13]) * Number(matrix_2[4]) + Number(matrix_1[14]) * Number(matrix_2[8]) + Number(matrix_1[15]) * Number(matrix_2[12]);
            result[13] = Number(matrix_1[12]) * Number(matrix_2[1]) + Number(matrix_1[13]) * Number(matrix_2[5]) + Number(matrix_1[14]) * Number(matrix_2[9]) + Number(matrix_1[15]) * Number(matrix_2[13]);
            result[14] = Number(matrix_1[12]) * Number(matrix_2[2]) + Number(matrix_1[13]) * Number(matrix_2[6]) + Number(matrix_1[14]) * Number(matrix_2[10]) + Number(matrix_1[15]) * Number(matrix_2[14]);
            result[15] = Number(matrix_1[12]) * Number(matrix_2[3]) + Number(matrix_1[13]) * Number(matrix_2[7]) + Number(matrix_1[14]) * Number(matrix_2[11]) + Number(matrix_1[15]) * Number(matrix_2[15]);

            document.getElementById("matrix_result_0_4").value = result[0];
            document.getElementById("matrix_result_1_4").value = result[1];
            document.getElementById("matrix_result_2_4").value = result[2];
            document.getElementById("matrix_result_3_4").value = result[3];
            document.getElementById("matrix_result_4_4").value = result[4];
            document.getElementById("matrix_result_5_4").value = result[5];
            document.getElementById("matrix_result_6_4").value = result[6];
            document.getElementById("matrix_result_7_4").value = result[7];
            document.getElementById("matrix_result_8_4").value = result[8];
            document.getElementById("matrix_result_9_4").value = result[9];
            document.getElementById("matrix_result_10_4").value = result[10];
            document.getElementById("matrix_result_11_4").value = result[11];
            document.getElementById("matrix_result_12_4").value = result[12];
            document.getElementById("matrix_result_13_4").value = result[13];
            document.getElementById("matrix_result_14_4").value = result[14];
            document.getElementById("matrix_result_15_4").value = result[15];

        }
    }

