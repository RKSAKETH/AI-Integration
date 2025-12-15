import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true 
    },
    
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true
    },
    
    role: {
      type: String,
      enum: ["user", "assistant", "system"],
      required: true
    },

    content: {
      type: String,
      required: true
    },

    tokensUsed: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Message", messageSchema);
