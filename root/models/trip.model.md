#Trips table

table name:** trips

##Columns:

-id:uuid,primary key,
auto-generated
-customer_id:uuid, froeign key_--user(id),not null
--vehicle_id:uuid,foreign key--vehicle(id),not null

-satrt_date:timetamp,default now()
-end_Date:timstamp,nullable
--location:text,notnull
-distance_km:numeric,not null
-passengers:integer,not null
-trip_cost:numeric,deafult 0
--is _comleter:boolean,default false
--created_At :timestamp.defaultnow()

Relationship

--customer(user.id)==trips(custo,mer_id)
-vehicle(vehicle.d)==tips (vehicle_id)