import { capitalizeSentence } from "./content-utils";
import { factsForPage } from "./location-facts";
import { PHONE_DISPLAY, locationName, serviceBaseSlug, type SeoPage } from "./pages";

export type FaqItem = { q: string; a: string };
export type ContentSection = { h2: string; paragraphs: string[] };

const serviceDetails: Record<string, string> = {
  "truck-tire-repair": "Give the truck unit number, the affected axle and, on a dual assembly, the inside or outside position. Mention whether the truck is carrying a load.",
  "semi-truck-tire-repair": "Tell dispatch whether the tire is on the tractor or the trailer. Identify the axle, trailer number and whether the rig is coupled or waiting in a yard.",
  "mobile-truck-tire-repair": "Describe the truck and the space around it. A service vehicle may need different access at a customer dock, a scale or a fenced fleet yard.",
  "truck-roadside-assistance": "Give the highway, direction of travel and nearest marked exit or kilometre sign. Mention whether the tractor, trailer or both need attention.",
  "emergency-tire-repair": "Start with where the vehicle stopped and whether it is on a road, shoulder or private property. Dispatch can use those details to discuss the available response.",
  "24-hour-tire-repair": "For an after-hours request, give a callback number that will reach someone at the vehicle. Ask which tire sizes and service options are available at this hour.",
  "roadside-tire-repair": "Describe the vehicle position using details you already know. The dispatcher can discuss whether a visit at that location is feasible or another arrangement is needed.",
  "mobile-tire-repair": "Tell dispatch whether the vehicle is in a driveway, an underground garage or an open lot. Access and clearance can determine which mobile service options are available.",
  "tire-repair": "Tell the technician what changed and when. A recent pressure warning, a recurring leak and damage noticed after an impact give different starting points for an assessment.",
  "flat-tire-repair": "Say when you first noticed the flat and whether the vehicle moved afterwards. If you know whether there is a spare, include that in the request.",
  "tire-puncture-repair": "Mention any object or puncture you already noticed and which tire is affected. A technician needs to inspect the tire before confirming whether a repair is possible.",
  "tire-leak-repair": "Tell the technician how often the same tire loses pressure and whether the problem started after recent wheel or tire work. This history helps narrow the inspection.",
};

function service(page: SeoPage) {
  return page.keyword.replace(/ near me$/i, "");
}

export function h1For(page: SeoPage) {
  return `${capitalizeSentence(service(page))} in ${locationName(page)}`;
}

export function heroLeadFor(page: SeoPage) {
  return serviceDetails[serviceBaseSlug(page.slug)] ?? "Give dispatch the vehicle type, wheel position and the location where the tire can be inspected.";
}

export function introFor(page: SeoPage) {
  const place = locationName(page);
  const facts = page.kind === "city" ? factsForPage(page.area, "city") : undefined;
  const directions = facts
    ? `For a call in ${place}, a landmark such as ${facts.landmark} can help orient the dispatcher. If you are near ${facts.neighbourhood}, give the entrance for vehicles as well as the street address.`
    : "For a request in Canada, start with the province and municipality. On a highway, the route number and direction of travel are more useful than the name of a distant town.";
  return `If you need ${service(page)} in ${place}, call ${PHONE_DISPLAY} with your location, vehicle type and the tire position if known. ${heroLeadFor(page)} ${directions} Ask which options are available for your vehicle, what the visit would cost and when to expect the next update. You can make the initial call even if you do not have the tire size or all the vehicle details.`;
}

export function sectionsFor(page: SeoPage): ContentSection[] {
  const sections = [
    {
      h2: "Help dispatch find the vehicle",
      paragraphs: [
        "Give the street address and the entrance that a service vehicle should use. A shopping centre or industrial park may have several entrances on different roads. A parking level, row or loading bay is helpful once the technician reaches the property. Tell dispatch who can provide access if the gate closes before the scheduled visit.",
        "For a highway call, distinguish the road you are on from the exit you passed. A landmark visible across a divided road may be on the other carriageway. Use information you already have, such as the location shown on your phone or the last exit you remember. You do not need to walk along the road to collect details.",
      ],
    },
    {
      h2: "Identify the vehicle and wheel",
      paragraphs: [
        "Give the make and model, or the fleet unit number if that identifies the vehicle more reliably. Describe the wheel from the driver's position, for example front passenger side or rear driver side. For a trailer, specify whether you mean the towing vehicle or the trailer. Mention a second affected tire at the start of the call.",
        "If the tire size is already in your service records or a photo, have it ready. If it is unknown, say so. Some vehicles use different sizes on different axles. A previous estimate or order can help the technician identify what was fitted, though the markings on the vehicle still need to be checked before replacement.",
      ],
    },
    {
      h2: "Describe what you noticed",
      paragraphs: [
        "Tell the technician whether the pressure loss happened suddenly or over several days. Mention a recent tire rotation, seasonal changeover or impact if it preceded the issue. Describe the warning you saw or the change you felt in your own words. The technician can use that sequence without relying on a diagnosis made over the phone.",
        "Existing photos can help explain which wheel is involved. A close view of a loose object or the outside of a tire cannot show the condition of the whole tire. If you do not already have a photo, continue the conversation using the vehicle description and location. Dispatch can explain what information is still needed.",
      ],
    },
    {
      h2: "Compare the service options",
      paragraphs: [
        "Ask whether the quote covers assessment only, a repair if suitable, installation of an available spare or provision of a replacement tire. These are different jobs. If the first option is unavailable after inspection, ask the technician to explain the alternative and its price before you authorize the change.",
        "If the vehicle has a spare, mention whether it is a full-size spare or a temporary spare if you know. If there is a wheel lock, identify who has the key. For rental or leased vehicles, check the agreement for the party that approves repairs and give dispatch the appropriate contact or reference.",
      ],
    },
    {
      h2: "Confirm timing and price",
      paragraphs: [
        "Request the callout fee, the labour included, and the cost of any parts under consideration. Ask how travel, after-hours service, disposal and tax would appear on the estimate. If the technician needs to inspect the tire before pricing the repair, confirm the inspection charge separately so you know what the initial authorization covers.",
        "Ask when to expect the next update and which number it will come from. A visit time may depend on the vehicle's location, suitable tire stock and access to the property. If the vehicle moves or the person meeting the technician changes, update dispatch using the same service reference to avoid a second request.",
      ],
    },
  ];
  if (page.kind === "national") {
    sections.push({
      h2: "Coordinate a fleet or multi-vehicle request",
      paragraphs: [
        "A fleet dispatcher can provide a unit number, the driver’s callback number and the name of the person who can approve work. State whether the driver may authorize an inspection or whether the technician must first contact the fleet office. A purchase order for the visit may have a different limit from an authorization for a replacement tire.",
        "When reporting several vehicles, identify each wheel concern separately. Two similar trucks in the same yard can have different specifications. Tell the dispatcher which vehicle needs attention first and whether the appointment must fit a site's gate or loading hours. Record any authorization against the correct unit so that the eventual invoice can be matched to the service request.",
      ],
    }, {
      h2: "Keep a record of the visit",
      paragraphs: [
        "Ask the technician to identify the wheel inspected, what they found and what work you approved. If a replacement is fitted, record its size and the work order number. If work must continue at a shop, ask which parts of the initial assessment were completed so the next technician can pick up the request accurately.",
        "Before closing the request, confirm the contact for questions about the invoice and any follow-up identified by the technician. Keep the estimate and the final work order together. A fleet office can use the vehicle number, date, location and wheel position to distinguish this event from an earlier service call concerning the same vehicle.",
      ],
    });
  }
  return sections;
}

export function faqsFor(page: SeoPage): FaqItem[] {
  const place = locationName(page);
  return [
    { q: `What information do I need for ${service(page)} in ${place}?`, a: heroLeadFor(page) },
    { q: "Can I request help without knowing the tire size?", a: `Yes. Call ${PHONE_DISPLAY} with your location and vehicle details. Tell dispatch which information is unknown so they can explain the next step.` },
    { q: "Can a repair be confirmed by phone?", a: "A technician needs to inspect the tire to determine whether it can be repaired. Ask what the assessment covers and who will approve further work." },
    { q: "What if the vehicle belongs to a fleet?", a: "Give the unit number and the contact who can authorize work. Mention any purchase-order requirements before booking the visit." },
  ];
}

export function faqHeadingFor(page: SeoPage) {
  return `Questions about ${service(page)} in ${locationName(page)}`;
}

export function breadcrumbLabels(page: SeoPage) {
  const place = locationName(page);
  const kw = capitalizeSentence(service(page));
  if (page.kind === "national") {
    return { hub: "Services", hubPath: "/services", parent: null, current: `${kw} Canada` };
  }
  return { hub: "Cities", hubPath: "/locations", parent: place, current: `${kw} ${place}` };
}
