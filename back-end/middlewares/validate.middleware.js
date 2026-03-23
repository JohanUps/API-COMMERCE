//BUT : VERIFIER QUE LES DONNÉES CORRESPONDENT A UN SCHÉMA VALIDE
const validate = (schema) => {
  return (req, res, next) => {
    const{error, value} = schema.validate(req.body,{abortEarly: false});
    if(error){
      const  errors = error.details.map(d => ({
        field: d.context.key,
        message: d.message
      }));
      return res.status(400).json({errors});
    }
    req.validatedBody = value;
    next();
  };
};

module.exports = validate;