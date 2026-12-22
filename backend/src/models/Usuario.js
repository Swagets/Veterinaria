import mongoose from "mongoose";
import bcrypt from "bcrypt"; // Cambia a "bcryptjs" si instalaste esa librería

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    apellido: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    direccion: {
      type: String,
      required: true,
      trim: true,
      minlength: 5
    },
    celular: {
      type: String,
      required: true,
      trim: true,
      match: /^[0-9]{10}$/
    },
    correo: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },
    rol: {
      type: String,
      enum: ["administrador", "veterinario"],
      default: "veterinario"
    },
    estado: {
      type: Boolean,
      default: true
    },

    // Confirmación de correo electrónico
    correoConfirmado: {
      type: Boolean,
      default: false
    },
    tokenConfirmacion: {
      type: String,
      select: false
    },
    tokenConfirmacionExpira: {
      type: Date,
      select: false
    }
  },
  {
    timestamps: true
  }
);

usuarioSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

usuarioSchema.methods.compararPassword = async function (passwordIngresado) {
  return await bcrypt.compare(passwordIngresado, this.password);
};

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;