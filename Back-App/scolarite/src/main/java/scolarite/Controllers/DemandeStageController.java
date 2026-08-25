package scolarite.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scolarite.Models.DemandeStage;
import scolarite.Models.Etudiants;
import scolarite.Services.DemandeStageService;

@RestController
@CrossOrigin("*")
@RequestMapping("/Demande/Stage")
public class DemandeStageController {

	@Autowired
	DemandeStageService demandestageservice;
	
	// Add Etudiant
	@PostMapping("/Ajout")
	public DemandeStage Ajout(@RequestBody DemandeStage demande) {
		demande.setEtatDemande("En cours de traitement");
		return demandestageservice.Ajout(demande);
	}
	
	// Get ETudiants
	@GetMapping("/Afficher")
	public List<DemandeStage> ListEtudiants(){
		
		return demandestageservice.Afficher();
		
	}
	// Get 
		@GetMapping("/VerifStage/{idEtudiant}")
		public DemandeStage VerifStageByEtudiant(@PathVariable("idEtudiant") Etudiants etudiant){
			
			return demandestageservice.VerifStageByEtudiant(etudiant);
			
		}
	// Delete Demande Stage
				@DeleteMapping("/delete/{idDemande}")
				public void delete(@PathVariable("idDemande") int iddemande){
					
					 demandestageservice.delete(iddemande);
					
				}
	// Accepter demande Stage
				@GetMapping(value="/getDemandeStage/{id}")
				public DemandeStage getDemandeStage(@PathVariable("id") int id)
					{
					
					DemandeStage resultat=demandestageservice.GetStage(id);
					resultat.setEtatDemande("accepter");
					demandestageservice.Ajout(resultat);
						 return resultat;
					
					}
	
}
