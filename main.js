document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    const firstname = document.getElementById("firstname").value.trim();
    const middlename = document.getElementById("middlename").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const idnumber = document.getElementById("idnumber").value.trim();
    const batch = document.getElementById("batch").value.trim();
    const contactnumber = document.getElementById("contactnumber").value.trim();
    const technology = document.getElementById("technology").value;
    const namePattern = /^[A-Za-z]+(?: [A-Za-z]+)?$/;
    const idPattern = /^2023-\d{2}-\d{3}$/;
    const batchPattern = /^\d{2}$/;


    let errors = [];

    if (!namePattern.test(firstname)) {
      errors.push("• First name must contain letters only.");
    }

    if (middlename && !namePattern.test(middlename)) {
      errors.push("• Middle name must contain letters only.");
    }

    if (!namePattern.test(lastname)) {
      errors.push("• Last name must contain letters only.");
    }

    if (!idPattern.test(idnumber)) {
      errors.push("• ID number format must be 2023-XX-XXX (e.g., 2023-12-345).");
    }

    if (!batchPattern.test(batch)) {
      errors.push("• Batch must be exactly two digits (e.g., 23).");
    }

    if (technology === "") {
      errors.push("• Please select your technology.");
    }

    if (contactnumber === "") {
      errors.push("• Contact number is required.");
    }

    if (errors.length > 0) {
      alert("Please fix the following errors:\n\n" + errors.join("\n"));
      return;
    }

    alert("✅ Registered Successfully!");
    this.reset();
  });