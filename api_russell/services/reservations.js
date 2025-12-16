const Reservations = require('../data/reservations.json')


// calback pour lister les différents catways

exports.getAll = async (req, res, next) => {
    try{
        let reservations = await Reservations.find({});
        if(reservations){
            return res.render('reservations/list', {reservations: reservations});
        }
    } catch(error){
        return res.status(501).json(error);
    }
};

//callback pour ajouter une reservation 

exports.add = async(req,res,next) => {
    const temp = ({
        catwayNumber: req.body.catwayNumber,
        clientName: req.body.clientName,
        boatName: req.body.boatName,
        startDate: req.body.startDate,
        endDate: req.body.endDate,
    });
    try{
        let reservations = await Reservations.create (temp);

        return res.status(201).json(reservations);
    } catch(error){
        return res.status(501).json(error);
    }  
}

//callback pour ajouter une reservation  avec  son id

exports.getAll = async (res, req, next) => {
    const id = req.params.id;
    try{
        let reservations = await Reservations.findById(id);

        if(reservations){
            return res.status(200).json(reservations);
        }
        return res.status(404).json('reservations_not_found');
    } catch(error){
        return res.status(501).json(error);
    }

};

//callback pour supprimer un reservation DELETE

exports.delete =  async(req,res,next) => {
    const id = req.params.id;

        try{
            await Reservations.deleteOne({_id : id})

            return res.status(200).json('reservations_deleted');
        } catch(error) {
            return res.status(501).json(error);
        }
    
}


//callback pour modifier  un reservation PUT

exports.update = async(req,res,next) => {
    const temp = ({
        catwayNumber: req.body.catwayNumber,
        clientName: req.body.clientName,
        boatName: req.body.boatName,
        startDate: req.body.startDate,
        endDate: req.body.endDate,
    });

    try{
        let reservations = await Reservations.findOne({_id : id});
        if(reservations){
            Object.keys(temp).forEach((key) => {
                if(!!temp[key]){
                    catways[key] = temp[key];
                }
            });
            await catways.save();
            return res.status(200).json(reservations);
        }
        return res.status(404).json('reservations_not_found');
    } catch(error){
        return res.status(501).json(error);
    }
}



