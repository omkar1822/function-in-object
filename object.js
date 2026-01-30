let employee = {
    name: "omkar",
    company: "empliz",
    role: "developer",
    omkar: function ()    //function is mandatory   //in place of omkar we can insert any namei.e function call
    {
        console.log("welcome to " + this.role);
    }
}
employee.omkar();