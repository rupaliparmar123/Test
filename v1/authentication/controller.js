const authService = require("./service");
const logger = require("../../utils/logger");

exports.test = async (req, res) => {

    const response = await authService.testService();

    res.json(response);

};
exports.register = async (req, res) => {

    try {

        const response = await authService.register(req.body);

        res.status(201).json(response);

    } catch (error) {

         logger.error(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

exports.login = async (req, res) => {

    try {

        const response = await authService.login(req.body);

        if (!response.success) {

            return res.status(400).json(response);

        }

        return res.status(200).json(response);

    } catch (error) {

         logger.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
exports.refreshToken = async (req, res) => {

    try {

        const response = await authService.refreshToken(req.body);

        if (!response.success) {

            return res.status(400).json(response);

        }

        return res.status(200).json(response);

    }

    catch (error) {

         logger.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.getUsers = async (req, res) => {

    try {

        const response = await authService.getUsers();

        res.status(200).json(response);

    } catch (error) {

         logger.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.getUserById = async (req, res) => {

    try {

        const id = req.params.id;

        const response = await authService.getUserById(id);

        res.status(200).json(response);

    } catch (error) {

         logger.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.updateUser = async (req, res) => {

    try {

        const id = req.params.id;

        const response = await authService.updateUser(id, req.body);

        res.status(200).json(response);

    } catch (error) {

         logger.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.deleteUser = async (req, res) => {

    try {

        const id = req.params.id;

        const response = await authService.deleteUser(id);

        res.status(200).json(response);

    } catch (error) {

         logger.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
exports.profile = async (req, res) => {

    try {

        const response = await authService.profile(req.user.id);

        return res.status(200).json(response);

    } catch (error) {

         logger.error(error);
         
        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
console.log("Login Function =>", exports.login);
console.log("Login Function =>", exports.profile);