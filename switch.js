let userrole = "student"

switch (userrole) {
    case "admin":
        console.log("Admin access granted");
        break;
    case "author":
        console.log("author access granted");
        break;
    case "editor":
        console.log("editor access granted");
        break;
    default:
        console.log("access denied");
        break;
}

// swicth statememts are Strict equality even data type ===

let day = 3;

switch (day) {
    case 0:
    case 6:
        console.log("Happy Weekend")//group multiple conditions
        break;
    case 1:
        console.log("Happy Monday")
        break;
    case 2:
    case 3:
    case 4:
        console.log("Happy Midweek")
        break;
    case 5:
        console.log("Happy Friday")
        break;
    default:
        break;
}