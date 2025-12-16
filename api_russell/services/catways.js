const Catways = require('../data/catways.json')

// calback pour lister les différents catways

exports.getAll = async (req, res, next) => {
    try{
        let catways = await Catways.find({});
        if(catways){
            return res.render('catways/list', {catways: catways});
        }
    } catch(error){
        return res.status(501).json(error);
    }
};

// callback pour recuperer  un catways via son id

exports.getById = async (req, res, next) => {
    const id = req.params.id;

    try{
        let catways = await Catways.findById(id);

        if(catways){
            return res.status(200).json(catways);
        }
        return res.status(404).json('catways_not_found');
    } catch(error){
        return res.status(501).json(error);
    }

};

//callback pour ajouter un catways 

exports.add = async(req,res,next) => {
    const temp = ({
        catwayNumber: req.body.catwayNumber,
        catmayType: req.body.catwayType,
        catwayState: req.body.catwayState,
    });
    try{
        let catways = await Catways.create (temp);

        return res.status(201).json(catways);
    } catch(error){
        return res.status(501).json(error);
    }  
};

//callback pour modifier  un catways 

exports.update = async(req,res,next) => {
    const temp = ({
        catwayNumber: req.body.catwayNumber,
        catmayType: req.body.catwayType,
        catwayState: req.body.catwayState,
    });

    try{
        let catways = await Catways.findOne({_id : id});
        if(catways){
            Object.keys(temp).forEach((key) => {
                if(!!temp[key]){
                    catways[key] = temp[key];
                }
            });
            await catways.save();
            return res.status(200).json(catways);
        }
        return res.status(404).json('catways_not_found');
    } catch(error){
        return res.status(501).json(error);
    }
};

//callback pour supprimer un catways 

exports.delete =  async(req,res,next) => {
    const id = req.params.id;
        try{
            await Catways.deleteOne({_id : id})

            return res.status(200).json('catways_deleted');
        } catch(error) {
            return res.status(501).json(error);
        }
    
};


