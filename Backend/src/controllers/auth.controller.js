const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")
const interviewReportModel = require("../models/interviewReport.model")

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController(req, res) {

    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ { username }, { email } ]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "Account already exists with this email address or username"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token)


    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {

    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token)
    res.status(200).json({
        message: "User loggedIn successfully.",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res) {

    const user = await userModel.findById(req.user.id)



    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}


/**
 * @name getUserStatsController
 * @description get stats for the current logged-in user: total reports, average match score, top skill gaps
 * @access private
 */
async function getUserStatsController(req, res) {

    const userId = req.user.id

    const reports = await interviewReportModel.find({ user: userId })

    const totalReports = reports.length
    const averageMatchScore = totalReports > 0
        ? Math.round(reports.reduce((sum, r) => sum + (r.matchScore || 0), 0) / totalReports)
        : 0

    // Aggregate all skill gaps across reports and count frequency
    const skillGapMap = {}
    reports.forEach(report => {
        (report.skillGaps || []).forEach(gap => {
            const key = gap.skill
            if (!skillGapMap[key]) {
                skillGapMap[key] = { skill: gap.skill, severity: gap.severity, count: 0 }
            }
            skillGapMap[key].count++
        })
    })

    // Sort by frequency, take top 8
    const topSkillGaps = Object.values(skillGapMap)
        .sort((a, b) => b.count - a.count)
        .slice(0, 8)

    // Recent reports (last 5)
    const recentReports = reports
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map(r => ({
            id: r._id,
            title: r.title,
            matchScore: r.matchScore,
            createdAt: r.createdAt
        }))

    res.status(200).json({
        message: "User stats fetched successfully",
        stats: {
            totalReports,
            averageMatchScore,
            topSkillGaps,
            recentReports
        }
    })
}



module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController,
    getUserStatsController
}