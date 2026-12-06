import userModel from '../models/user-model.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const controller = {
    deleteOne : async function (req, res) {
        try {
            await userModel.deleteOne(req.params.id)
            res.status(200).json({message: `Usuário ${req.params.id} deletado    com sucesso`});

        } catch (err) {
            res.status(400).json({message: `Não foi possível deletar o usuário ${req.body.name}`})
        }   
    },

    getOne : async function (req, res) {
        try {
            const result = await userModel.findOne({cpf: req.params.id}, {__v: false, _id: false})
            const json  = result.toObject();
            res.status(200).json(json);

        } catch(err) {
            res.status(400).json({message: `Não foi possível encontrar o usuário ${req.body.name}`})
        }
    },

    updateOne : async function (req, res) {
        try {
            await userModel.updateOne({cpf: req.params.id}, req.body, {upsert: true})
            res.status(200).json({message: `Usuário atualizado com sucesso`});

        } catch (err) {
            res.status(400).json({message: `Não foi possível atualizar o usuário ${req.body.name}`})
        }
        
    },

    getAll : async function (req, res) {
        const result = await userModel.getAll({}, {__v: false, _id: false})
        res.status(200).json(result);
    },
    
    create : async function (req, res) {
        try {
            const user = req.   body;
            const passwordEcrypted =    await bcrypt.hash(user.password,10)
            user.password = passwordEcrypted;
            const result = await userModel.create(user)
            res.status(201).json(result);
            
        } catch (err) {
            res.status(400).json({message: `Não foi possível criar o usuário ${req.body.name}`});
        }
    },

    login: async function (req, res) {
        const result = await userModel.findOne({email: req.body.email}, {__v: false, _id: false})
        const user = result.toObject();
        if (!user) {
            return res.status(404).json({message: 'Usuário não encontrado'})
        }

        const match = await bcrypt.compare(req.body.password, user.password)
        if (!match) {
            return res.status(401).json({message: 'Senha inválida'})
        }

        const token = jwt.sign(user, process.env.SECRET, {expiresIn: '1h'})
        res.status(200).json({message: 'Login bem-sucedido', token})
    }
}

export default controller