-- Run ONCE in Supabase > SQL Editor
alter table products add column if not exists gallery text;
with p(slug,name,descr) as (values
('fasteners','Hex Bolts and Nuts','Strong hex bolts and matching nuts for industrial and automotive assembly.'),
('fasteners','Machine Screws','Precision machine screws in different heads and sizes, supplied as per requirement.'),
('fasteners','Plain and Spring Washers','Flat and spring washers that spread load and keep joints tight.'),
('rubber-plastic-sheet-metal','Rubber Sheets and Gaskets','Rubber sheets and cut gaskets for sealing, cushioning and vibration control.'),
('rubber-plastic-sheet-metal','Plastic Moulded Parts','Custom plastic moulded parts, clips and bushes made to your drawing or sample.'),
('rubber-plastic-sheet-metal','Sheet Metal Brackets','Fabricated sheet metal brackets and parts in your required size and finish.'),
('ev-battery','EV Battery Pack Components','Components for 2W, 3W and 4W electric vehicle battery packs.'),
('ev-battery','Motor and Controller Connectors','Connectors and harness parts for EV motors and controllers.'),
('ev-battery','EV Charging Connectors','Charging side connectors and cable accessories for electric vehicles.'),
('battery-insulation','Thermal Insulation Sheets','Insulation sheets that help protect battery packs from heat.'),
('battery-insulation','Heat Shield Wraps','Reflective heat shield wraps and sleeves for battery and wiring protection.'),
('battery-insulation','Cell Spacers and Insulators','Spacers and insulating parts used between cells and inside battery packs.'),
('wires-cables','Automotive Wires','Single core automotive wires in many colours and sizes.'),
('wires-cables','EV High Voltage Cables','Orange high voltage cables for electric vehicle power connections.'),
('wires-cables','Multicore and Shielded Cables','Multicore and shielded cables for signal and control wiring.'),
('terminals-connectors','Automotive Connectors','Sealed and unsealed connectors from leading brands for automotive wiring.'),
('terminals-connectors','Crimp Terminals','Crimp terminals and pins for secure and reliable wire connections.'),
('terminals-connectors','Waterproof Seals and Plugs','Rubber seals and cavity plugs that keep water and dust out of connectors.'),
('fuses-relays','Blade Fuses','Standard and mini blade fuses in all common ratings.'),
('fuses-relays','Automotive Relays','Relays for switching lights, pumps, fans and other loads.'),
('fuses-relays','Fuse Boxes and Holders','Fuse boxes and in-line holders to protect vehicle and equipment circuits.'),
('electrical-protection','Heat Shrink Tubing','Heat shrink tubing that insulates and protects wires and joints.'),
('electrical-protection','Braided Sleeving','Expandable braided sleeving that bundles and protects cables.'),
('electrical-protection','Cable Ties and Clips','Cable ties, clips and clamps for neat and secure wiring.'),
('harness-power-cords','Custom Wire Harness','Wire harnesses built to your drawing for vehicles and equipment.'),
('harness-power-cords','EV Battery Cables','Battery cables with terminals and connectors for electric vehicles.'),
('harness-power-cords','Appliance Power Cords','Power cords for home appliances and electrical equipment.'),
('ev-busbars','Copper Busbars','Copper busbars with insulation for efficient current carrying.'),
('ev-busbars','Aluminium Busbars','Lightweight aluminium busbars cut and bent to your design.'),
('ev-busbars','Flexible Braided Busbars','Flexible braided busbars that absorb vibration and ease installation.')
)
insert into products(category_id,name,description,specs,sort)
select c.id,p.name,p.descr,E'Customization|As per your drawing, sample or specification\nSupply|Prototype to bulk quantity\nQuotation|Share your requirement and get a quick quote',row_number() over()
from p join categories c on c.slug=p.slug;
