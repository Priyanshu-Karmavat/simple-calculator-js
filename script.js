        function appendValue(value) {
            document.getElementById("display").value += value;
        }

        function clearDisplay() {
            document.getElementById("display").value = "";
        }

        function calculate() {
            try {
                document.getElementById("display").value = eval(document.getElementById("display").value);
            } catch {
                document.getElementById("display").value = "Error";
            }
        }



        let btn = document.getElementById("switch")
        let clc = document.querySelector(".calculator")
        btn.addEventListener("click", () => {
            if (document.body.classList.toggle('dark_mode')) {
                clc.style.backgroundColor = "white";
                clc.style.color = "black";
                btn.style.backgroundColor = "white";
            }
            else {
                document.body.classList.toggle('light_mode')
                clc.style.backgroundColor = "black";
                clc.style.color = "white";
                btn.style.backgroundColor = "black";
            }
        });