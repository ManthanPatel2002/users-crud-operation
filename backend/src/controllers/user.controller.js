import escapeStringRegexp from "escape-string-regexp";
import User from "../models/user.model.js";

// GET /api/users?page=1&limit=5&name=John&email=biz
export const getUsers = async (req, res) => {
    const { page, limit, name, email } = req.query;



    const users = await Promise.all(


        [
            await User.find({
            name: escapeStringRegexp((name ?? ''), { options: 'i' }),
            email: escapeStringRegexp((email ?? ''), { options: 'i' })
        }).skip((page - 1) * limit).limit(limit),


        await User.countDocuments({
            name: escapeStringRegexp((name ?? ''), { options: 'i' }),
            email: escapeStringRegexp((email ?? ''), { options: 'i' })
        }),

        ])

    res.status(200).json({
        success: true,
        data: users,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    });
};

// GET /api/users/:id
export const getUser = async (req, res) => {
    const { id } = req.validated.params;

    const user = await User.findOne({ id }, { _id: 0 });
    if (!user) {
        return res.status(404).json({ success: false, message: `User with id ${id} not found` });
    }

    res.status(200).json({ success: true, data: user });
};
