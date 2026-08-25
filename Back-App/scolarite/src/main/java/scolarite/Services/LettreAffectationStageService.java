package scolarite.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scolarite.Models.Etudiants;
import scolarite.Models.LettreAffectation;
import scolarite.Repositories.LettreAffectationRepositorie;

@Service
@Transactional
public class LettreAffectationStageService {
	@Autowired
	LettreAffectationRepositorie lettrerepositorie;
	
	
	public LettreAffectation Ajout(LettreAffectation letter) {
		return lettrerepositorie.save(letter);
	}
	
	
		public List<LettreAffectation> Afficher() {
			return (List<LettreAffectation>) lettrerepositorie.findAll();
		}
		public LettreAffectation getLelltreByEtudiant(Etudiants etudiant) {
			return lettrerepositorie.findByEtudiant(etudiant);
		}
	
}
