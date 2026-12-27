const getStudentName = () => {
    return "Siyami Prabakaran";
};

const getCampusName = () => {
    return "UEL Campus";
};

const dateOfBirth = "04/12/2003";

const Studentgrade = (marks) => {
    if (marks > 50 && marks < 70) {
        return "B grade";
    } else {
        return "A grade";
    }
};

exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateOfBirth;
exports.Studentgrade = Studentgrade;