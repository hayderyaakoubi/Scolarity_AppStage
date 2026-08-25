package scolarite.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scolarite.Models.Etudiants;
import scolarite.Models.LettreAffectation;
import scolarite.Services.LettreAffectationStageService;

@RestController
@CrossOrigin("*")
@RequestMapping("/lettre/Affectation")
public class LettreAffectationController {

	@Autowired
	LettreAffectationStageService lettreaffecationservice;
	
	// Add Etudiant
	@PostMapping("/Ajout")
	public LettreAffectation Ajout(@RequestBody LettreAffectation lettre) {
		return lettreaffecationservice.Ajout(lettre);
	}
	
	// Get ETudiants
	@GetMapping("/Afficher")
	public List<LettreAffectation> ListEtudiants(){
		
		return lettreaffecationservice.Afficher();
		
	}
	
	// Get LettreETudiants
		@GetMapping("/Etudiant/{etudiant}")
		public LettreAffectation LettreByEtudiant(@PathVariable("etudiant") Etudiants etudiant){
			
			return lettreaffecationservice.getLelltreByEtudiant(etudiant);
			
		}
}
