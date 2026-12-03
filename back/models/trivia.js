import mongoose from "mongoose"

const preguntaSchema = new mongoose.Schema({
    question: { type: String, required: true },
    correct_answer: { type: String, required: true },
    incorrect_answers: { type: [String], required: true }
}, { _id: false })

const votoSchema = new mongoose.Schema({
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },
    puntaje: { type: Number, required: true, min: 1, max: 5 }
}, { _id: false })

const triviaSchema = new mongoose.Schema({
    category: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    vecesJugada: { type: Number, default: 0, min: 0 },
    questions: { type: [preguntaSchema], required: true },
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },
    votos: { type: [votoSchema], default: [] }
},
    {
        toJSON: { virtuals: true }
    })

export const Trivia = mongoose.model("Trivia", triviaSchema)
