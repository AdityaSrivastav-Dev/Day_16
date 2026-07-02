const Post = require("../models/Post")


const createPost = async (req,res)=>{
  try{
    const {title,content} = req.body;
    if(!title || !content){
      return res.status(404).json({
        success:false,
        message:"title and content are required"
      });
    }
    const post = await Post.create({title,content,user:req.user._id});
      res.status(201).json({
            success: true,
            message: "Post Created Successfully",
            post
        });
  }
  catch(err){
    res.status(500).json({
      success:false,
      message:"unable to add post",
      error:err.message
    })

  }
};


const getAllPost = async(req, res) => {
  try{
    const posts = await Post.find();
    res.json({
      success:true,
      message:"All Posts",
      total:posts.length,
      posts
    })

  }
  catch{
    res.status(500).json({
      success:false,
      message:"unable to fetch Post",
      error:err.message
    });
  }

}


const getMyPost =async(req, res) => {
  try{
         const posts = await Post.find({user:req.user._id});
         res.status(201).json({
          success:true,
          message:"ypur posts",
          total:posts.length,
          posts
         });
  }
  catch{
    res.status(500).json({
      success:false,
      message:"unable to fetch your posts",
      error:err.message
      
    });
  }
}


const getSinglePost = async(req, res) => {
  try{

    const {id} = req.params;
    const post =await Post.findById(id);
    if(!post){
       res.status(401).json({
          success:false,
          message:"posts not found",
        
         });
    }
     res.status(201).json({
            success: true,
            message: "Post Found",
            post
        });
         
        
  }
  catch{
    res.status(500).json({
      success:false,
      message:"unable to fetch your posts",
      error:err.message
      
    });
  }
}

const updatePost = async (req, res) => {
    try {
        console.log(req.body);
        const { id } = req.params;
        const { title, content } = req.body;

        let post = await Post.findById(id);
        if(!post){
            return res.status(401).json({
                success:false,
                message:"Post Not Found"
            })
        }

        console.log(req.user);
        if(post.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You can only update your own Post"
            });
        }

        post.title = title || post.title;
        post.content = content || post.content;
        await post.save();

        res.status(200).json({
            success:true,
            message:"Post Updated",
            post
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Unable to Update Post",
            error: err.message
        })
    }
};


const deletePost = async (req, res) => {
    try {
        console.log(req.body);
        const { id } = req.params;
        const { title, content } = req.body;

        let post = await Post.findById(id);
        if(!post){
            return res.status(401).json({
                success:false,
                message:"Post Not Found"
            })
        }

        console.log(req.user);
        if(post.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You can only delete your own Post"
            });
        }

        await Post.findByIdAndDelete(id);

        res.status(200).json({
            success:true,
            message:"Post Deleted",
            post
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Unable to Update Post",
            error: err.message
        })
    }
};



module.exports = { createPost, getAllPost, getMyPost, getSinglePost ,updatePost,deletePost};


// get - all post
// get - my post
// put - update post
// delete - own post