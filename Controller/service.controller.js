import Service from "../Model/service.model.js";

export const updateService = async (request, response, next) => {
    try {
        const { id } = request.params;
        const { eventType, price, facilities } = request.body;
        const service = await Service.findByPk(id);
        if (!service)
            return response.status(404).json({ message: "Request Response not found" });
        await service.update({ eventType, price, facilities });
        return response.status(201).json({ message: "service Updated Successfully" });
    }
    catch (err) {
        console.log(err);
        return response.status(501).json({ error: "Internal Server Error" });
    }

}
export const getServiceById = async (request, response, next) => {
    try {
        const { id } = request.params
        const service = await Service.findByPk(id);
        if (!service)
            return response.status(401).json({ message: "Request Response not found" });
        return response.status(201).json(service);
    }
    catch(err){
        console.log(err);
        return response.status(501).json({error:"Internal Server Error"});
    }
}

export const getAllService = async (request, response, next) => {
    try {
        const services = await Service.findAll({raw:true});
        console.log(services);
        if (!services)
            return response.status(404).json({ message: "there is no service" });
        return response.status(201).json({services});
    }
    catch (err) {
        console.log(err);
        return response.status(501).json({ error: "Internal Server Error" });
    }
}
export const addService = async (request, response, next) => {
    console.log(request.user);
    const venderId = request.user.id
    try {
        const { eventType, price ,facilities} = request.body;
        if (!eventType || !price)
            return response.status(400).json({ message: "please fill the required details" });
        const service = await Service.create({ eventType, price,facilities, venderId })
        return response.status(201).json({ message: "sevice created successfully", service });
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server Error" });
    }
}

export const deleteService = async (request, response, next) => {
    try {
        const { id } = request.params;
        const venderId = request.user.id
        const service = await Service.findOne({where:{id,venderId}});
        service.destroy();
        return response.status(201).json({ message: "Service deleted", service });
    }
    catch (err) {
        console.log(err);
        return response.status(501).json({ error: "Internal Server Error" });
    }
}