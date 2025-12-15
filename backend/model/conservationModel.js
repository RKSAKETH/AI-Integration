import conversationSchema from "../schema/conversationSchema";

const Conversation = mongoose.model("Conversation",conversationSchema);
export default Conversation