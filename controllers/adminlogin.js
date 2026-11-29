
import dotenv from "dotenv";
dotenv.config();

const adminloginfunc = async (req, res) => {
    try {
        const { emailofadmin, passwordofadmin } = req.body;

        if (emailofadmin !== process.env.ADMIN_EMAIL) {
            return res.render("adminlogin.ejs", {
                msg: "Wrong email!"
            });
        }

        if (passwordofadmin !== process.env.ADMIN_PASSWORD) {
            return res.render("adminlogin.ejs", {
                msg: "Wrong password!"
            });
        }

        // Create session
        req.session.signin = true;

        // Save session before redirecting
        req.session.save((err) => {
            if (err) {
                console.error("Session save error:", err);
                return res.status(500).send("Session error");
            }

            console.log("Login successful!");
            console.log("Session:", req.session);

            return res.redirect("/admindashboard");
        });

    } catch (error) {
        console.error(error);
        return res.status(500).send("Internal Server Error");
    }
};

export default adminloginfunc;
