function generateResume() {
  document.getElementById("pName").innerText = document.getElementById("name").value;
  document.getElementById("pEmail").innerText =
    document.getElementById("email").value + " | " + document.getElementById("phone").value;

  document.getElementById("pAbout").innerText = document.getElementById("about").value;

  let skills = document.getElementById("skills").value.split(",");
  let skillList = "";
  skills.forEach(skill => {
    skillList += "<li>" + skill.trim() + "</li>";
  });
  document.getElementById("pSkills").innerHTML = skillList;

  document.getElementById("pExperience").innerText = document.getElementById("experience").value;
  document.getElementById("pEducation").innerText = document.getElementById("education").value;
}

function downloadPDF() {
  window.print();
}